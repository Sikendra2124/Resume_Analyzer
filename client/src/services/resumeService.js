import api from './api';

export const resumeService = {
    uploadResume: async (file) => {
        const formData = new FormData();
        formData.append('resume', file);

        const response = await api.post('/resume/upload', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    },

    getUserResumes: async () => {
        const response = await api.get('/resume/all');
        return response.data;
    },

    deleteResume: async (resumeId) => {
        const response = await api.delete(`/resume/${resumeId}`);
        return response.data;
    },
};
