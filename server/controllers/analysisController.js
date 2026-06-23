import Analysis from '../models/Analysis.js';
import Resume from '../models/Resume.js';
import User from '../models/User.js';
import { analyzeResumeWithGemini } from '../utils/gemini.js';

// Rule-based ATS scoring
const calculateATSScore = (resumeText, jobDescription) => {
    const resumeLower = resumeText.toLowerCase();
    const jobLower = jobDescription.toLowerCase();

    let score = 0;
    let issueCount = 0;

    // 1. Extract keywords from job description
    const jobKeywords = jobLower
        .split(/\s+/)
        .filter((word) => word.length > 4)
        .slice(0, 30);

    const keywordMatches = jobKeywords.filter((keyword) =>
        resumeLower.includes(keyword)
    ).length;
    const keywordScore = (keywordMatches / Math.max(jobKeywords.length, 1)) * 40;
    score += keywordScore;

    // 2. Check for required sections
    const requiredSections = [
        'experience',
        'education',
        'skills',
        'contact',
    ];

    let sectionScore = 0;
    requiredSections.forEach((section) => {
        if (resumeLower.includes(section)) {
            sectionScore += 10;
        } else {
            issueCount++;
        }
    });
    score += sectionScore;

    // 3. Check formatting issues
    const wordCount = resumeText.split(/\s+/).length;
    if (wordCount < 100 || wordCount > 1500) {
        issueCount++;
    }

    // 4. Check for proper email/phone format
    const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
    const phoneRegex = /(\d{3}[-.\s]?\d{3}[-.\s]?\d{4}|\d{10})/;

    if (emailRegex.test(resumeText)) {
        score += 10;
    } else {
        issueCount++;
    }

    if (phoneRegex.test(resumeText)) {
        score += 10;
    }

    // 5. Deduct for formatting issues
    score -= issueCount * 5;

    return Math.max(0, Math.min(100, Math.round(score)));
};

export const analyzeResume = async (req, res, next) => {
    try {
        const { resumeId, jobDescription } = req.body;

        // Validate input
        if (!resumeId || !jobDescription) {
            return res.status(400).json({
                message: 'Resume ID and job description are required',
            });
        }

        if (jobDescription.length < 50) {
            return res.status(400).json({
                message: 'Job description must be at least 50 characters',
            });
        }

        // Get resume
        const resume = await Resume.findById(resumeId);
        if (!resume) {
            return res.status(404).json({ message: 'Resume not found' });
        }

        if (resume.userId.toString() !== req.userId.toString()) {
            return res.status(403).json({ message: 'Unauthorized' });
        }

        // Get AI analysis from Gemini
        let aiAnalysis;
        try {
            aiAnalysis = await analyzeResumeWithGemini(
                resume.extractedText,
                jobDescription
            );
        } catch (error) {
            return res.status(500).json({ message: `Gemini API error: ${error.message}` });
        }

        // Calculate ATS score
        const atsScore = calculateATSScore(
            resume.extractedText,
            jobDescription
        );

        // Create analysis record
        const analysis = new Analysis({
            userId: req.userId,
            resumeId: resumeId,
            jobDescription,
            matchScore: aiAnalysis.matchScore,
            atsScore,
            missingSkills: aiAnalysis.missingSkills || [],
            keywordGaps: aiAnalysis.keywordGaps || [],
            suggestions: aiAnalysis.suggestions || [],
            formatIssues: aiAnalysis.formatIssues || [],
        });

        await analysis.save();

        // Update user analysis count
        await User.findByIdAndUpdate(
            req.userId,
            { $inc: { analysisCount: 1 } }
        );

        res.status(201).json({
            success: true,
            message: 'Analysis completed successfully',
            analysis,
        });
    } catch (error) {
        next(error);
    }
};

export const getAnalysisHistory = async (req, res, next) => {
    try {
        const { page = 1, limit = 10 } = req.query;

        const skip = (page - 1) * limit;

        const analyses = await Analysis.find({ userId: req.userId })
            .populate('resumeId', 'fileName')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(parseInt(limit));

        const total = await Analysis.countDocuments({ userId: req.userId });

        res.status(200).json({
            success: true,
            analyses,
            pagination: {
                total,
                page: parseInt(page),
                limit: parseInt(limit),
                pages: Math.ceil(total / limit),
            },
        });
    } catch (error) {
        next(error);
    }
};

export const getAnalysisById = async (req, res, next) => {
    try {
        const analysis = await Analysis.findById(req.params.analysisId)
            .populate('resumeId', 'fileName extractedText')
            .populate('userId', 'name email');

        if (!analysis) {
            return res.status(404).json({ message: 'Analysis not found' });
        }

        if (analysis.userId._id.toString() !== req.userId.toString()) {
            return res.status(403).json({ message: 'Unauthorized' });
        }

        res.status(200).json({
            success: true,
            analysis,
        });
    } catch (error) {
        next(error);
    }
};

export const deleteAnalysis = async (req, res, next) => {
    try {
        const analysis = await Analysis.findById(req.params.analysisId);

        if (!analysis) {
            return res.status(404).json({ message: 'Analysis not found' });
        }

        if (analysis.userId.toString() !== req.userId.toString()) {
            return res.status(403).json({ message: 'Unauthorized' });
        }

        await Analysis.findByIdAndDelete(req.params.analysisId);

        res.status(200).json({
            success: true,
            message: 'Analysis deleted successfully',
        });
    } catch (error) {
        next(error);
    }
};
