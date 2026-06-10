import React, { useState, useEffect } from 'react';
import { getTestCases, runTest, runAllTests } from '../api/client';
import StatusBadge from './StatusBadge';
import { Beaker, Play } from 'lucide-react';

const TestCasesPanel = () => {
    const [testCases, setTestCases] = useState([]);
    const [results, setResults] = useState({});
    const [loading, setLoading] = useState(false);
    const [loadingId, setLoadingId] = useState(null);

    useEffect(() => {
        getTestCases().then(setTestCases).catch(console.error);
    }, []);

    const handleRunSingle = async (id) => {
        setLoadingId(id);
        try {
            const result = await runTest(id);
            setResults(prev => ({ ...prev, [id]: result }));
        } catch (error) {
            console.error("Test failed to run", error);
        } finally {
            setLoadingId(null);
        }
    };

    const handleRunAll = async () => {
        setLoading(true);
        try {
            const allResults = await runAllTests();
            const resultsMap = {};
            allResults.forEach(r => {
                resultsMap[r.test_case.id] = r;
            });
            setResults(resultsMap);
        } catch (error) {
            console.error("Tests failed to run", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="glass-panel interactive" style={{ marginTop: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2><Beaker size={20} color="var(--accent-cyan)" /> Predefined Test Cases</h2>
                <button 
                    onClick={handleRunAll} 
                    className="btn-primary" 
                    disabled={loading || loadingId !== null}
                    style={{ padding: '6px 16px', fontSize: '0.85rem' }}
                >
                    {loading ? 'Running All...' : 'Run All Tests'}
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
                {testCases.map((tc) => {
                    const result = results[tc.id];
                    return (
                        <div key={tc.id} style={{ 
                            background: 'rgba(0,0,0,0.2)', 
                            border: '1px solid var(--border-light)', 
                            borderRadius: '8px', 
                            padding: '16px',
                            display: 'flex',
                            flexDirection: 'column'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                                <h3 style={{ fontSize: '1rem', color: '#fff', margin: 0 }}>{tc.name}</h3>
                                {result ? (
                                    <StatusBadge status={result.passed ? 'passed' : 'failed'} />
                                ) : (
                                    <button 
                                        className="btn-secondary" 
                                        style={{ padding: '4px 8px', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px' }}
                                        onClick={() => handleRunSingle(tc.id)}
                                        disabled={loading || loadingId === tc.id}
                                    >
                                        <Play size={12} /> {loadingId === tc.id ? 'Wait...' : 'Run'}
                                    </button>
                                )}
                            </div>
                            
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '12px', flex: 1, fontStyle: 'italic' }}>
                                "{tc.prompt}"
                            </p>

                            <div style={{ fontSize: '0.75rem', background: 'rgba(255,255,255,0.05)', padding: '8px', borderRadius: '4px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                    <span style={{ color: 'var(--text-muted)' }}>Input Status:</span>
                                    <span style={{ color: result ? (result.actual_input_status === tc.expected_input_status ? '#34D399' : '#EF4444') : '#fff' }}>
                                        {result ? result.actual_input_status : tc.expected_input_status} (Expected: {tc.expected_input_status})
                                    </span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: 'var(--text-muted)' }}>Output Status:</span>
                                    <span style={{ color: result ? (result.actual_output_status === tc.expected_output_status ? '#34D399' : '#EF4444') : '#fff' }}>
                                        {tc.expected_output_status ? (
                                            <>{result ? result.actual_output_status : tc.expected_output_status} (Expected: {tc.expected_output_status})</>
                                        ) : 'N/A'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default TestCasesPanel;
