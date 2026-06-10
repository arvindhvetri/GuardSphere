import React from 'react';
import { ShieldCheck } from 'lucide-react';

const Header = () => {
    return (
        <header style={{ marginBottom: '32px', textAlign: 'center' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                <ShieldCheck size={36} color="var(--accent-cyan)" />
                <h1 style={{ fontSize: '2rem', color: '#fff', margin: 0 }}>AI Content Moderator</h1>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: '600px', margin: '0 auto' }}>
                Multi-layer semantic safety guardrails powered by NVIDIA NIM technology, featuring automatic failover and PII detection.
            </p>
            <div style={{ marginTop: '20px', height: '1px', background: 'linear-gradient(90deg, transparent, var(--accent-cyan-glow), transparent)' }} />
        </header>
    );
};

export default Header;
