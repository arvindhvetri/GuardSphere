import React from 'react';

const StatusBadge = ({ status }) => {
    let colorClass = 'status-blue';
    
    if (['safe', 'approved', 'passed'].includes(status)) {
        colorClass = 'status-green';
    } else if (['modified', 'filtered'].includes(status)) {
        colorClass = 'status-amber';
    } else if (['blocked', 'rejected', 'failed'].includes(status)) {
        colorClass = 'status-red';
    }

    return (
        <span className={`status-badge ${colorClass}`}>
            {status}
        </span>
    );
};

export default StatusBadge;
