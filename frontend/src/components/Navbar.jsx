import React from 'react';
import { NavLink } from 'react-router-dom';
import { ShieldCheck, Activity, Beaker, LayoutDashboard, Terminal } from 'lucide-react';

const Navbar = () => {
    return (
        <nav style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            padding: '16px 40px',
            background: 'var(--bg-panel)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(10px)',
            position: 'sticky',
            top: 0,
            zIndex: 100
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <ShieldCheck size={28} color="var(--accent-cyan)" />
                <h1 style={{ fontSize: '1.25rem', color: '#fff', margin: 0, fontWeight: '600' }}>AI Moderator</h1>
            </div>
            
            <div style={{ display: 'flex', gap: '20px' }}>
                <NavLink 
                    to="/" 
                    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                >
                    <LayoutDashboard size={18} /> Analysis
                </NavLink>
                <NavLink 
                    to="/payload" 
                    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                >
                    <Terminal size={18} /> Payloads
                </NavLink>
                <NavLink 
                    to="/tests" 
                    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                >
                    <Beaker size={18} /> Test Cases
                </NavLink>
                <NavLink 
                    to="/logs" 
                    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                >
                    <Activity size={18} /> System Logs
                </NavLink>
            </div>

            <style jsx>{`
                .nav-link {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    color: var(--text-muted);
                    text-decoration: none;
                    padding: 8px 16px;
                    border-radius: 8px;
                    font-size: 0.95rem;
                    transition: all 0.2s ease;
                }
                .nav-link:hover {
                    color: #fff;
                    background: rgba(255, 255, 255, 0.05);
                }
                .nav-link.active {
                    color: var(--accent-cyan);
                    background: rgba(0, 212, 255, 0.1);
                    font-weight: 500;
                }
            `}</style>
        </nav>
    );
};

export default Navbar;
