import React from 'react';
import LogsPanel from '../components/LogsPanel';
import { Activity } from 'lucide-react';

const LogsPage = () => {
    return (
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 24px' }}>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                <h1 style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', fontSize: '2rem', color: '#fff', margin: 0, marginBottom: '8px' }}>
                    <Activity size={32} color="var(--accent-cyan)" /> System Audit Logs
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
                    A centralized ledger of all recent Guardrail inferences and fallback operations.
                </p>
            </div>

            <LogsPanel refreshTrigger={Date.now()} />
        </div>
    );
};

export default LogsPage;
