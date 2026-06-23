import express from 'express';
import { body } from 'express-validator';
import {
    analyzeResume,
    getAnalysisHistory,
    getAnalysisById,
    deleteAnalysis,
} from '../controllers/analysisController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post(
    '/',
    protect,
    [
        body('resumeId').notEmpty().withMessage('Resume ID is required'),
        body('jobDescription')
            .isLength({ min: 50 })
            .withMessage('Job description must be at least 50 characters'),
    ],
    analyzeResume
);

router.get('/history/all', protect, getAnalysisHistory);
router.get('/:analysisId', protect, getAnalysisById);
router.delete('/:analysisId', protect, deleteAnalysis);

export default router;
