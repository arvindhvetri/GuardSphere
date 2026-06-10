import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8000/api',
    headers: {
        'Content-Type': 'application/json'
    }
});

export const analyzeContent = async (text, apiConfig) => {
    const payload = { text };
    if (apiConfig && apiConfig.enabled) {
        payload.api_config = apiConfig;
    }
    const response = await api.post('/analyze', payload);
    return response.data;
};

export const getTestCases = async () => {
    const response = await api.get('/test-cases');
    return response.data;
};

export const runTest = async (testId) => {
    const response = await api.post(`/run-test/${testId}`);
    return response.data;
};

export const runAllTests = async () => {
    const response = await api.post('/run-test');
    return response.data;
};

export const getLogs = async (limit = 50, offset = 0) => {
    const response = await api.get(`/logs?limit=${limit}&offset=${offset}`);
    return response.data;
};
