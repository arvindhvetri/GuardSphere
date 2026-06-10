import React from 'react';

const ConfidenceBar = ({ issue, score }) => {
    const percentage = (score * 100).toFixed(0);
    
    // Inverse color logic: high confidence for an "issue" means RED
    // High confidence for "safe" means GREEN
    let color = issue === 'safe' ? '#10B981' : '#EF4444';
    
    return (
        <div style={{ marginBottom: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '4px' }}>
                <span style={{ textTransform: 'capitalize' }}>{issue.replace(/_/g, ' ')}</span>
                <span>{percentage}%</span>
            </div>
            <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
                <div 
                    style={{ 
                        width: `${percentage}%`, 
                        height: '100%', 
                        background: color,
                        transition: 'width 1s ease-out'
                    }} 
                />
            </div>
        </div>
    );
};

export default ConfidenceBar;
