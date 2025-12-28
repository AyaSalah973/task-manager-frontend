import React from 'react';
import PropTypes from 'prop-types';
import TaskItem from './TaskItem';

const TaskList = ({ 
  tasks, 
  loading, 
  optimisticUpdates,
  onUpdateStatus, 
  onDelete,
  formatDate,
  getStatusColor,
  getStatusText,
  getFormattedStatusText,
  getStatusBadgeVariant
}) => {
  if (loading && tasks.length === 0) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3">Loading tasks...</p>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="text-center py-5">
        <div className="text-muted mb-3">
          <i className="bi bi-inbox" style={{ fontSize: '3rem' }}></i>
          <p className="mt-3">No tasks found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map(task => {
        const isOptimistic = optimisticUpdates[task.id]?.isUpdating || task.isOptimistic;
        
        return (
          <TaskItem
            key={task.id}
            task={task}
            isOptimistic={isOptimistic}
            onUpdateStatus={onUpdateStatus}
            onDelete={onDelete}
            formatDate={formatDate}
            getStatusColor={getStatusColor}
            getStatusText={getStatusText}
            getFormattedStatusText={getFormattedStatusText}
            getStatusBadgeVariant={getStatusBadgeVariant}
          />
        );
      })}
    </div>
  );
};

TaskList.propTypes = {
  tasks: PropTypes.array.isRequired,
  loading: PropTypes.bool,
  optimisticUpdates: PropTypes.object,
  onUpdateStatus: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  formatDate: PropTypes.func.isRequired,
  getStatusColor: PropTypes.func.isRequired,
  getStatusText: PropTypes.func.isRequired,
  getFormattedStatusText: PropTypes.func.isRequired,
  getStatusBadgeVariant: PropTypes.func.isRequired
};

TaskList.defaultProps = {
  optimisticUpdates: {}
};

export default TaskList;