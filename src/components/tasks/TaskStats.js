import React from 'react';
import PropTypes from 'prop-types';

const TaskStats = ({ 
  totalTasks,
  pendingCount,
  inProgressCount,
  doneCount,
  getStatusPercentage,
  getStatusColor,
  getFormattedStatusText,
  getStatusBadgeVariant
}) => {
  const stats = [
    { key: 'pending', count: pendingCount, label: 'Pending' },
    { key: 'in_progress', count: inProgressCount, label: 'In Progress' },
    { key: 'done', count: doneCount, label: 'Completed' }
  ];

  return (
    <div className="card shadow-sm h-100">
      <div className="card-body">
        <h5 className="card-title fw-bold mb-4">
          <i className="bi bi-graph-up me-2"></i>
          Task Status Overview
        </h5>
        
        <div className="text-center mb-4">
          <div className="display-4 fw-bold text-primary">{totalTasks}</div>
          <div className="text-muted">Total Tasks</div>
        </div>
        <div className="mb-4">
          <div className="d-flex justify-content-between mb-1">
            <small className="text-muted">Task Completion</small>
            <small className="fw-bold">{getStatusPercentage("done")}%</small>
          </div>
          <div className="progress" style={{ height: "12px" }}>
            <div 
              className="progress-bar bg-warning" 
              style={{ width: `${getStatusPercentage("pending")}%` }}
              title={`Pending: ${pendingCount} tasks`}
            />
            <div 
              className="progress-bar bg-primary" 
              style={{ width: `${getStatusPercentage("in_progress")}%` }}
              title={`In Progress: ${inProgressCount} tasks`}
            />
            <div 
              className="progress-bar bg-success" 
              style={{ width: `${getStatusPercentage("done")}%` }}
              title={`Completed: ${doneCount} tasks`}
            />
          </div>
        </div>

        <div className="d-flex flex-column gap-2">
          {stats.map(({ key, count, label }) => (
            <div 
              key={key} 
              className="d-flex align-items-center justify-content-between p-3 rounded"
              style={{ 
                backgroundColor: `${getStatusColor(key)}15`,
                border: `1px solid ${getStatusColor(key)}30`
              }}
            >
              <div className="d-flex align-items-center gap-3">
                <div 
                  className="rounded-circle d-flex align-items-center justify-content-center"
                  style={{ 
                    width: '40px', 
                    height: '40px', 
                    backgroundColor: getStatusColor(key),
                    color: 'white'
                  }}
                >
                  <span className="fw-bold">{count}</span>
                </div>
                <div>
                  <div className="fw-bold">{label}</div>
                  <small className="text-muted">{getStatusPercentage(key)}% of total</small>
                </div>
              </div>
              <span 
                className={`badge rounded-pill bg-${getStatusBadgeVariant(key)}`}
              >
                {count}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

TaskStats.propTypes = {
  totalTasks: PropTypes.number.isRequired,
  pendingCount: PropTypes.number.isRequired,
  inProgressCount: PropTypes.number.isRequired,
  doneCount: PropTypes.number.isRequired,
  getStatusPercentage: PropTypes.func.isRequired,
  getStatusColor: PropTypes.func.isRequired,
  getFormattedStatusText: PropTypes.func.isRequired,
  getStatusBadgeVariant: PropTypes.func.isRequired
};

export default TaskStats;