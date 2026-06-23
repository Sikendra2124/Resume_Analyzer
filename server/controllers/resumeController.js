import Resume from '../models/Resume.js';
import { extractTextFromResume } from '../utils/fileExtraction.js';
import fs from 'fs';
import path from 'path';

export const uploadResume = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }

        const file = req.file;
        const fileType = file.originalname.split('.').pop().toLowerCase();

        // Validate file type
        if (!['pdf', 'docx'].includes(fileType)) {
            // Clean up uploaded file
            fs.unlinkSync(file.path);
            return res.status(400).json({ message: 'Only PDF and DOCX files are allowed' });
        }

        // Extract text from resume
        let extractedText = '';
        try {
            extractedText = await extractTextFromResume(file.path, fileType);
        } catch (error) {
            fs.unlinkSync(file.path);
            return res.status(400).json({ message: `Failed to extract text from file: ${error.message}` });
        }

        // Create resume record
        const resume = new Resume({
            userId: req.userId,
            fileName: file.originalname,
            fileUrl: `/uploads/${file.filename}`,
            extractedText,
            fileType,
        });

        await resume.save();

        res.status(201).json({
            success: true,
            message: 'Resume uploaded successfully',
            resume: {
                id: resume._id,
                fileName: resume.fileName,
                fileUrl: resume.fileUrl,
                extractedText: resume.extractedText.substring(0, 100) + '...',
            },
        });
    } catch (error) {
        // Clean up uploaded file if exists
        if (req.file && fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }
        next(error);
    }
};

export const getUserResumes = async (req, res, next) => {
    try {
        const resumes = await Resume.find({ userId: req.userId }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            resumes,
        });
    } catch (error) {
        next(error);
    }
};

export const deleteResume = async (req, res, next) => {
    try {
        const resume = await Resume.findById(req.params.resumeId);

        if (!resume) {
            return res.status(404).json({ message: 'Resume not found' });
        }

        if (resume.userId.toString() !== req.userId.toString()) {
            return res.status(403).json({ message: 'Unauthorized' });
        }

        // Delete file from uploads folder
        const filePath = path.join(process.cwd(), 'uploads', resume.fileUrl.split('/').pop());
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
        }

        await Resume.findByIdAndDelete(req.params.resumeId);

        res.status(200).json({
            success: true,
            message: 'Resume deleted successfully',
        });
    } catch (error) {
        next(error);
    }
};
