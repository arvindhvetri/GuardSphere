import React from 'react';
import TestCasesPanel from '../components/TestCasesPanel';
import { Beaker } from 'lucide-react';

const TestCasesPage = () => {
    return (
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 24px' }}>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                <h1 style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', fontSize: '2rem', color: '#fff', margin: 0, marginBottom: '8px' }}>
                    <Beaker size={32} color="var(--accent-cyan)" /> Automated Test Suite
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
                    Verify safety guardrails against a battery of automated injection, PII, and toxicity tests.
                </p>
            </div>
            
            <TestCasesPanel />
        </div>
    );
};

export default TestCasesPage;
