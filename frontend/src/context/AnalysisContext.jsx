import React, { createContext, useContext, useState, useCallback } from 'react';
import { analyzeContent } from '../api/client';

const AnalysisContext = createContext();

export const AnalysisProvider = ({ children }) => {
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);

    const analyze = useCallback(async (text, apiConfig) => {
        if (apiConfig && apiConfig.enabled && !apiConfig.api_key.trim()) {
            setError("Custom API Key is required when Custom LLM is enabled.");
            return;
        }

        setLoading(true);
        setError(null);
        // We don't reset result here so the previous one stays visible until the new one arrives
        
        try {
            const data = await analyzeContent(text, apiConfig);
            setResult(data);
            return data;
        } catch (err) {
            const errorMsg = err.response?.data?.detail || err.message || "An error occurred";
            setError(errorMsg);
            throw new Error(errorMsg);
        } finally {
            setLoading(false);
        }
    }, []);

    return (
        <AnalysisContext.Provider value={{ 
            analyze, 
            loading, 
            result, 
            error, 
            setResult 
        }}>
            {children}
        </AnalysisContext.Provider>
    );
};

export const useAnalysis = () => {
    const context = useContext(AnalysisContext);
    if (!context) {
        throw new Error('useAnalysis must be used within an AnalysisProvider');
    }
    return context;
};
