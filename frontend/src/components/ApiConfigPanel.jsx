import React from 'react';
import { Key, Globe, Cpu, Power } from 'lucide-react';

const ApiConfigPanel = ({ apiConfig, setApiConfig }) => {
    
    const toggleEnabled = () => {
        setApiConfig(prev => ({ ...prev, enabled: !prev.enabled }));
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setApiConfig(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="glass-panel interactive animate-in" style={{ animationDelay: '0.2s', marginTop: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h2>Custom LLM API</h2>
                <button 
                    onClick={toggleEnabled}
                    style={{
                        background: apiConfig.enabled ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255, 255, 255, 0.1)',
                        color: apiConfig.enabled ? '#34D399' : 'var(--text-muted)',
                        padding: '6px 12px',
                        border: `1px solid ${apiConfig.enabled ? 'rgba(16, 185, 129, 0.4)' : 'rgba(255, 255, 255, 0.2)'}`,
                        borderRadius: '20px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '0.85rem'
                    }}
                >
                    <Power size={14} />
                    {apiConfig.enabled ? 'Enabled' : 'Disabled'}
                </button>
            </div>
            
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '20px' }}>
                Provide standard OpenAI-compatible API details. If disabled or fails, the system automatically falls back to NVIDIA NIM models.
            </p>

            <div style={{ display: 'grid', gap: '16px', opacity: apiConfig.enabled ? 1 : 0.5, pointerEvents: apiConfig.enabled ? 'auto' : 'none', transition: 'all 0.3s' }}>
                <div>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', marginBottom: '6px', color: 'var(--text-muted)' }}>
                        <Globe size={14} /> API Endpoint URL
                    </label>
                    <input 
                        type="text" 
                        name="endpoint"
                        value={apiConfig.endpoint}
                        onChange={handleChange}
                        placeholder="https://api.openai.com/v1"
                    />
                </div>
                
                <div>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', marginBottom: '6px', color: 'var(--text-muted)' }}>
                        <Key size={14} /> API Key
                    </label>
                    <input 
                        type="password" 
                        name="api_key"
                        value={apiConfig.api_key}
                        onChange={handleChange}
                        placeholder="sk-..."
                    />
                </div>
                
                <div>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', marginBottom: '6px', color: 'var(--text-muted)' }}>
                        <Cpu size={14} /> Model Name
                    </label>
                    <input 
                        type="text" 
                        name="model"
                        value={apiConfig.model}
                        onChange={handleChange}
                        placeholder="gpt-4o"
                    />
                </div>
            </div>
        </div>
    );
};

export default ApiConfigPanel;
