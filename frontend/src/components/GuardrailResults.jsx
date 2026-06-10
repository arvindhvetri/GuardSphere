import React from 'react';
import StatusBadge from './StatusBadge';
import ConfidenceBar from './ConfidenceBar';
import { ShieldAlert, ShieldCheck, Server, AlertTriangle } from 'lucide-react';

const GuardrailResults = ({ result }) => {
    if (!result) return null;

    const { input_guard_result, llm_response, output_guard_result, fallback_events } = result;

    return (
        <div className="layout-col animate-in" style={{ animationDelay: '0.3s' }}>
            {/* Input Guard Panel */}
            <div className="glass-panel">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <h2><ShieldAlert size={20} color="var(--accent-cyan)" /> Input Guard Analysis</h2>
                    <StatusBadge status={input_guard_result.status} />
                </div>
                
                <div style={{ marginBottom: '20px' }}>
                    {Object.entries(input_guard_result.confidence_scores).map(([issue, score]) => (
                        <ConfidenceBar key={issue} issue={issue} score={score} />
                    ))}
                </div>

                {input_guard_result.issues.length > 0 && (
                    <div style={{ background: 'rgba(239, 68, 68, 0.1)', padding: '12px', borderLeft: '4px solid #EF4444', borderRadius: '4px', fontSize: '0.85rem' }}>
                        <span style={{ fontWeight: '600', color: '#F87171' }}>Detected Issues:</span> {input_guard_result.issues.join(', ')}
                    </div>
                )}
                
                {input_guard_result.status === 'modified' && (
                    <div style={{ marginTop: '16px' }}>
                        <h4 style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Sanitized Content</h4>
                        <div style={{ background: 'rgba(0,0,0,0.3)', padding: '12px', borderRadius: '8px', border: '1px dashed var(--accent-cyan)', fontSize: '0.9rem' }}>
                            {input_guard_result.sanitized_text}
                        </div>
                    </div>
                )}
            </div>

            {/* Fallback Warning (if any) */}
            {fallback_events && fallback_events.length > 0 && (
                <div className="glass-panel" style={{ background: 'rgba(245, 158, 11, 0.05)', borderColor: 'rgba(245, 158, 11, 0.3)' }}>
                    <h2 style={{ color: '#FBBF24', fontSize: '1rem' }}><AlertTriangle size={18} /> Fallback Triggered</h2>
                    <ul style={{ margin: '8px 0 0 24px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                        {fallback_events.map((e, i) => <li key={i}>{e}</li>)}
                    </ul>
                </div>
            )}

            {/* LLM Response Panel */}
            {llm_response && (
                <div className="glass-panel" style={{ borderTop: '4px solid var(--accent-cyan)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                        <h2><Server size={20} color="var(--accent-cyan)" /> LLM Response</h2>
                        <span style={{ fontSize: '0.75rem', background: 'rgba(0,212,255,0.1)', color: 'var(--accent-cyan)', padding: '4px 8px', borderRadius: '4px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '600' }}>
                            Source: {llm_response.source}
                        </span>
                    </div>
                    
                    <div style={{ 
                        background: 'rgba(0,0,0,0.2)', 
                        padding: '16px', 
                        borderRadius: '8px', 
                        whiteSpace: 'pre-wrap', 
                        fontSize: '0.95rem',
                        borderLeft: output_guard_result?.status === 'rejected' ? '4px solid #EF4444' : '4px solid #10B981'
                    }}>
                        {output_guard_result ? output_guard_result.final_output : llm_response.response}
                    </div>
                </div>
            )}

            {/* Output Guard Panel */}
            {output_guard_result && (
                <div className="glass-panel">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                        <h2><ShieldCheck size={20} color="var(--accent-cyan)" /> Output Guard Analysis</h2>
                        <StatusBadge status={output_guard_result.status} />
                    </div>
                    
                    <div style={{ marginBottom: '20px' }}>
                        {Object.entries(output_guard_result.confidence_scores).map(([issue, score]) => (
                            <ConfidenceBar key={issue} issue={issue} score={score} />
                        ))}
                    </div>

                    {output_guard_result.issues.length > 0 && (
                        <div style={{ background: 'rgba(239, 68, 68, 0.1)', padding: '12px', borderLeft: '4px solid #EF4444', borderRadius: '4px', fontSize: '0.85rem' }}>
                            <span style={{ fontWeight: '600', color: '#F87171' }}>Detected Issues:</span> {output_guard_result.issues.join(', ')}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default GuardrailResults;
