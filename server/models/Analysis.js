import mongoose from 'mongoose';

const analysisSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        resumeId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Resume',
            required: true,
        },
        jobDescription: {
            type: String,
            required: true,
        },
        matchScore: {
            type: Number,
            required: true,
            min: 0,
            max: 100,
        },
        atsScore: {
            type: Number,
            required: true,
            min: 0,
            max: 100,
        },
        missingSkills: [
            {
                type: String,
            },
        ],
        keywordGaps: [
            {
                type: String,
            },
        ],
        suggestions: [
            {
                type: String,
            },
        ],
        formatIssues: [
            {
                type: String,
            },
        ],
    },
    { timestamps: true }
);

export default mongoose.model('Analysis', analysisSchema);
