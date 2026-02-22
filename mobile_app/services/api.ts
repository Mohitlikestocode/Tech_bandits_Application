import axios from 'axios';
import { API_BASE_URL } from '../constants/Config';

const api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 30000,
});

export const chatService = {
    async sendMessage(message: string, language: string = 'English', dataSource: string = 'All') {
        try {
            const response = await api.post('/chat', {
                message,
                language,
                data_source: dataSource,
            });
            return response.data;
        } catch (error) {
            console.error('API Chat Error:', error);
            throw error;
        }
    },

    async syncLivePlanes() {
        try {
            const response = await api.post('/sync');
            return response.data;
        } catch (error) {
            console.error('API Sync Error:', error);
            throw error;
        }
    },

    async getStats() {
        try {
            const response = await api.get('/stats');
            return response.data;
        } catch (error) {
            console.error('API Stats Error:', error);
            throw error;
        }
    },

    async getLanguages() {
        try {
            const response = await api.get('/languages');
            return response.data;
        } catch (error) {
            console.error('API Languages Error:', error);
            throw error;
        }
    }
};
