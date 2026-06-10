import { useState } from 'react';
import { analyzeContent } from '../api/client';

export const useAnalyze = () => {
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);

    const analyze = async (text, apiConfig) => {
        setLoading(true);
        setError(null);
        setResult(null);
        
        try {
            const data = await analyzeContent(text, apiConfig);
            setResult(data);
        } catch (err) {
            setError(err.response?.data?.detail || err.message || "An error occurred");
        } finally {
            setLoading(false);
        }
    };

    return { analyze, loading, result, error, setResult };
};
