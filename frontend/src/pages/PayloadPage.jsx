import React from 'react';
import Header from '../components/Header';
import { useAnalysis } from '../context/AnalysisContext';
import { Terminal, Database, ArrowRightLeft, ShieldAlert, ShieldCheck, Cpu } from 'lucide-react';

const PayloadPage = () => {
    const { result } = useAnalysis();

    if (!result) {
        return (
            <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '40px 24px' }}>
                <Header />
                <div style={{ 
                    textAlign: 'center', 
                    padding: '80px 20px', 
                    background: 'rgba(255,255,255,0.02)', 
                    borderRadius: '12px', 
                    border: '1px dashed rgba(255,255,255,0.1)' 
                }}>
                    <Database size={48} style={{ color: 'var(--text-muted)', marginBottom: '16px', opacity: 0.5 }} />
                    <h3 style={{ color: 'var(--text-muted)' }}>No Active Analysis Found</h3>
                    <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem', marginTop: '8px' }}>
                        Run an analysis on the Dashboard first to see technical payload data.
                    </p>
                </div>
            </div>
        );
    }

    const { input_guard_result, llm_response, output_guard_result } = result;

    const PayloadSection = ({ title, icon: Icon, data, color = "var(--accent-cyan)" }) => (
        <div className="glass-panel animate-in" style={{ marginBottom: '24px' }}>
            <h2 style={{ fontSize: '1rem', color: '#fff', marginBottom: '16px' }}>
                <Icon size={20} style={{ color, marginRight: '8px' }} />
                {title}
            </h2>
            <pre style={{ 
                background: '#0a0a0a', 
                padding: '20px', 
                borderRadius: '8px', 
                fontSize: '0.85rem', 
                overflow: 'auto', 
                maxHeight: '600px', 
                color: color,
                border: `1px solid ${color}20`,
                fontFamily: '"Fira Code", "JetBrains Mono", monospace',
                lineHeight: '1.4'
            }}>
                {JSON.stringify(data, null, 2)}
            </pre>
        </div>
    );

    return (
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 24px' }}>
            <Header />
            
            <div style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ background: 'var(--accent-cyan-glow)', padding: '8px', borderRadius: '8px' }}>
                    <ArrowRightLeft size={24} color="var(--accent-cyan)" />
                </div>
                <div>
                    <h1 style={{ fontSize: '1.5rem', marginBottom: '2px' }}>API Payload Inspector</h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Technical trace of input/output data structures</p>
                </div>
            </div>

            <div className="layout-grid" style={{ gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', alignItems: 'start' }}>
                <div className="layout-col">
                    <PayloadSection 
                        title="Input Guard Configuration & Result" 
                        icon={ShieldAlert} 
                        data={input_guard_result}
                        color="#00D4FF"
                    />
                    
                    {llm_response && (
                        <PayloadSection 
                            title="Primary LLM Request Result" 
                            icon={Cpu} 
                            data={llm_response}
                            color="#8B5CF6"
                        />
                    )}
                </div>

                <div className="layout-col">
                    {output_guard_result && (
                        <PayloadSection 
                            title="Output Guard Validation Result" 
                            icon={ShieldCheck} 
                            data={output_guard_result}
                            color="#10B981"
                        />
                    )}
                    
                    <PayloadSection 
                        title="Full Analysis Response Envelope" 
                        icon={Terminal} 
                        data={result}
                        color="var(--text-muted)"
                    />
                </div>
            </div>
        </div>
    );
};

export default PayloadPage;
