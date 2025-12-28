import React from 'react';
import PropTypes from 'prop-types';

const TaskItem = ({ 
  task, 
  isOptimistic = false,
  onUpdateStatus, 
  onDelete, 
  formatDate,
  getStatusColor,
  getStatusText,
  getFormattedStatusText,
  getStatusBadgeVariant
}) => {
  const {
    id,
    title,
    description,
    status,
    created_at,
    updated_at,
    isOptimistic: isTempTask
  } = task;

  const handleStatusChange = () => {
    if (isOptimistic) return; 
    
    const newStatus = status === "done" ? "pending" :
                     status === "pending" ? "in_progress" : "done";
    onUpdateStatus(id, newStatus);
  };

  const handleDelete = () => {
    if (isOptimistic) return; 
    onDelete(id);
  };

  return (
    <div 
      className={`card border-start border-4 mb-3 ${isOptimistic ? 'opacity-75' : ''} ${isTempTask ? 'border-dashed' : ''}`}
      style={{ 
        borderLeftColor: getStatusColor(status),
        borderLeftStyle: isTempTask ? 'dashed' : 'solid'
      }}
    >
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start">
          <div className="flex-grow-1">
            <div className="d-flex align-items-center gap-2 mb-2">
              <h5 className="fw-bold mb-0">
                {title}
                {isTempTask && (
                  <span className="ms-2 badge bg-secondary">
                    <i className="bi bi-clock me-1"></i>
                    Creating...
                  </span>
                )}
              </h5>
              <span 
                className={`badge bg-${getStatusBadgeVariant(status)} ${isOptimistic ? 'pulse-animation' : ''}`}
              >
                {getStatusText(status)}
                {isOptimistic && (
                  <span className="ms-1">
                    <i className="bi bi-arrow-clockwise"></i>
                  </span>
                )}
              </span>
            </div>
            
            {description && (
              <p className="text-muted mb-3">{description}</p>
            )}
            
            <div className="d-flex gap-4 text-muted small flex-wrap">
              <div>
                <i className="bi bi-calendar me-1"></i>
                <strong>Created:</strong> {formatDate(created_at)}
              </div>
              <div>
                <i className="bi bi-arrow-repeat me-1"></i>
                <strong>Status:</strong> {getFormattedStatusText(status)}
              </div>
              {updated_at && updated_at !== created_at && (
                <div>
                  <i className="bi bi-clock-history me-1"></i>
                  <strong>Updated:</strong> {formatDate(updated_at)}
                </div>
              )}
            </div>
          </div>
          
          <div className="d-flex flex-column gap-2 ms-3">
            <button
              type="button"
              className={`btn btn-sm ${status === "done" ? "btn-outline-success" :
                status === "in_progress" ? "btn-outline-primary" : "btn-outline-warning"}`}
              onClick={handleStatusChange}
              disabled={isOptimistic || isTempTask}
              title={status === "pending" ? "Start Task" : 
                     status === "in_progress" ? "Complete Task" : "Reopen Task"}
            >
              {isOptimistic ? (
                <div className="d-flex align-items-center">
                  <div className="spinner-border spinner-border-sm me-1" role="status">
                    <span className="visually-hidden">Updating...</span>
                  </div>
                  <span>Updating...</span>
                </div>
              ) : (
                <>
                  <i className={`bi ${status === "pending" ? "bi-play-fill" : 
                               status === "in_progress" ? "bi-check-lg" : "bi-arrow-counterclockwise"}`}></i>
                  <span className="ms-1 d-none d-md-inline">
                    {status === "pending" ? "Start" : 
                     status === "in_progress" ? "Complete" : "Reopen"}
                  </span>
                </>
              )}
            </button>
            <button
              type="button"
              className="btn btn-outline-danger btn-sm"
              onClick={handleDelete}
              disabled={isOptimistic || isTempTask}
              title="Delete Task"
            >
              <i className="bi bi-trash"></i>
              <span className="ms-1 d-none d-md-inline">Delete</span>
            </button>
          </div>
        </div>
        
       
        {isOptimistic && (
          <div className="mt-2">
            <small className="text-info">
              <i className="bi bi-info-circle me-1"></i>
              Updating in background...
            </small>
          </div>
        )}
        
        {isTempTask && (
          <div className="mt-2">
            <small className="text-secondary">
              <i className="bi bi-clock-history me-1"></i>
              Task is being created...
            </small>
          </div>
        )}
      </div>
    </div>
  );
};

TaskItem.propTypes = {
  task: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string,
    status: PropTypes.string.isRequired,
    created_at: PropTypes.string,
    updated_at: PropTypes.string,
    isOptimistic: PropTypes.bool
  }).isRequired,
  isOptimistic: PropTypes.bool,
  onUpdateStatus: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  formatDate: PropTypes.func.isRequired,
  getStatusColor: PropTypes.func.isRequired,
  getStatusText: PropTypes.func.isRequired,
  getFormattedStatusText: PropTypes.func.isRequired,
  getStatusBadgeVariant: PropTypes.func.isRequired
};

export default TaskItem;