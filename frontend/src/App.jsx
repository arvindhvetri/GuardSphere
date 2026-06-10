import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import AnalysisPage from './pages/AnalysisPage';
import TestCasesPage from './pages/TestCasesPage';
import LogsPage from './pages/LogsPage';

import { AnalysisProvider } from './context/AnalysisContext';
import PayloadPage from './pages/PayloadPage';

function App() {
    return (
        <AnalysisProvider>
            <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
                <Navbar />
                
                <main style={{ padding: '40px 0', flex: 1 }}>
                    <Routes>
                        <Route path="/" element={<AnalysisPage />} />
                        <Route path="/payload" element={<PayloadPage />} />
                        <Route path="/tests" element={<TestCasesPage />} />
                        <Route path="/logs" element={<LogsPage />} />
                    </Routes>
                </main>
            </div>
        </AnalysisProvider>
    );
}

export default App;
