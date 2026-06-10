import React from 'react';
import Header from '../components/Header';
import InputPanel from '../components/InputPanel';
import GuardrailResults from '../components/GuardrailResults';
import ApiConfigPanel from '../components/ApiConfigPanel';
import { useAnalysis } from '../context/AnalysisContext';
import { AlertCircle } from 'lucide-react';

const AnalysisPage = () => {
    const { analyze, loading, result, error } = useAnalysis();
    const [apiConfig, setApiConfig] = React.useState({
        enabled: false,
        api_key: '',
        endpoint: 'https://integrate.api.nvidia.com/v1',
        model: 'meta/llama-3.1-8b-instruct'
    });

    const handleAnalyze = async (text) => {
        await analyze(text, apiConfig);
    };

    return (
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 24px' }}>
            <Header />

            {error && (
                <div style={{ 
                    margin: '0 auto 24px', padding: '16px', 
                    background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', 
                    borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '12px', color: '#F87171' 
                }}>
                    <AlertCircle size={20} />
                    <span><strong>Error:</strong> {error}</span>
                </div>
            )}

            <div className="layout-grid">
                <div className="layout-col">
                    <InputPanel onAnalyze={handleAnalyze} loading={loading} />
                    <ApiConfigPanel apiConfig={apiConfig} setApiConfig={setApiConfig} />
                </div>
                
                <div className="layout-col">
                    <GuardrailResults result={result} />
                </div>
            </div>
        </div>
    );
};

export default AnalysisPage;
