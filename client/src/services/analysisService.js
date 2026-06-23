import api from './api';

export const analysisService = {
    analyzeResume: async (resumeId, jobDescription) => {
        const response = await api.post('/analysis', {
            resumeId,
            jobDescription,
        });
        return response.data;
    },

    getAnalysisHistory: async (page = 1, limit = 10) => {
        const response = await api.get('/analysis/history/all', {
            params: { page, limit },
        });
        return response.data;
    },

    getAnalysisById: async (analysisId) => {
        const response = await api.get(`/analysis/${analysisId}`);
        return response.data;
    },

    deleteAnalysis: async (analysisId) => {
        const response = await api.delete(`/analysis/${analysisId}`);
        return response.data;
    },
};
