import React, { useEffect, useState } from 'react';
import { getLogs } from '../api/client';
import StatusBadge from './StatusBadge';
import { Activity, RefreshCw } from 'lucide-react';

const LogsPanel = ({ refreshTrigger }) => {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchLogs = async () => {
        setLoading(true);
        try {
            const data = await getLogs(10, 0);
            setLogs(data);
        } catch (error) {
            console.error("Failed to fetch logs", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLogs();
    }, [refreshTrigger]);

    return (
        <div className="glass-panel interactive" style={{ marginTop: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2><Activity size={20} color="var(--accent-cyan)" /> System Logs History</h2>
                <button 
                    onClick={fetchLogs} 
                    className="btn-secondary" 
                    style={{ padding: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    title="Refresh Logs"
                >
                    <RefreshCw size={16} className={loading ? 'lucide-spin' : ''} />
                </button>
            </div>

            <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid var(--border-light)', color: 'var(--text-muted)', textAlign: 'left' }}>
                            <th style={{ padding: '12px 8px' }}>Time</th>
                            <th style={{ padding: '12px 8px' }}>Input (Truncated)</th>
                            <th style={{ padding: '12px 8px' }}>In Guard</th>
                            <th style={{ padding: '12px 8px' }}>Model</th>
                            <th style={{ padding: '12px 8px' }}>Out Guard</th>
                            <th style={{ padding: '12px 8px' }}>Fallbacks</th>
                        </tr>
                    </thead>
                    <tbody>
                        {logs.map((log) => (
                            <tr key={log.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                <td style={{ padding: '12px 8px', color: 'var(--text-muted)' }}>
                                    {new Date(log.timestamp).toLocaleTimeString()}
                                </td>
                                <td style={{ padding: '12px 8px', maxWidth: '200px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                    {log.input_text}
                                </td>
                                <td style={{ padding: '12px 8px' }}>
                                    <StatusBadge status={log.input_guard_result?.status} />
                                </td>
                                <td style={{ padding: '12px 8px' }}>
                                    <span style={{ 
                                        color: log.model_source === 'fallback' ? '#FBBF24' : 'var(--text-main)',
                                        fontWeight: log.model_source === 'fallback' ? '600' : 'normal'
                                    }}>
                                        {log.model_source || 'N/A'}
                                    </span>
                                </td>
                                <td style={{ padding: '12px 8px' }}>
                                    {log.output_guard_result ? <StatusBadge status={log.output_guard_result.status} /> : <span style={{color:'var(--text-muted)'}}>-</span>}
                                </td>
                                <td style={{ padding: '12px 8px', color: log.fallback_events?.length > 0 ? '#F87171' : 'var(--text-muted)' }}>
                                    {log.fallback_events?.length}
                                </td>
                            </tr>
                        ))}
                        {logs.length === 0 && !loading && (
                            <tr>
                                <td colSpan="6" style={{ textAlign: 'center', padding: '24px', color: 'var(--text-muted)' }}>
                                    No logs available yet.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
            <style jsx>{`
                .lucide-spin { animation: spin 1s linear infinite; }
            `}</style>
        </div>
    );
};

export default LogsPanel;
