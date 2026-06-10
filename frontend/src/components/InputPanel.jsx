import React, { useState } from 'react';
import { Send, Loader2, Eraser } from 'lucide-react';

const InputPanel = ({ onAnalyze, loading }) => {
    const [text, setText] = useState('');

    const handleSubmit = () => {
        if (!text.trim()) return;
        onAnalyze(text);
    };

    return (
        <div className="glass-panel interactive layout-col animate-in" style={{ animationDelay: '0.1s' }}>
            <h2>Input Content</h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '-12px' }}>
                Enter text to analyze for toxicity, PII, and prompt injection.
            </p>
            
            <div style={{ position: 'relative' }}>
                <textarea 
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Type or paste your prompt here..."
                    disabled={loading}
                />
                <div style={{ position: 'absolute', bottom: '12px', right: '12px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {text.length} chars
                </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <button 
                    className="btn-secondary" 
                    onClick={() => setText('')}
                    disabled={loading || text.length === 0}
                    style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                    <Eraser size={16} />
                    Clear
                </button>
                <button 
                    className="btn-primary" 
                    onClick={handleSubmit}
                    disabled={loading || text.length === 0}
                    style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: '160px', justifyContent: 'center' }}
                >
                    {loading ? <Loader2 size={18} className="lucide-spin" /> : <Send size={18} />}
                    {loading ? 'Analyzing...' : 'Analyze Content'}
                </button>
            </div>
            
            <style jsx>{`
                .lucide-spin {
                    animation: spin 2s linear infinite;
                }
                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    );
};

export default InputPanel;
