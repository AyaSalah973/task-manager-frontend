import React, { useState, useEffect, useCallback, useMemo } from "react";
import { api } from "../api/api";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import AddTaskForm from "./AddTaskForm";
import Pagination from "./Pagination";
import TaskList from "./tasks/TaskList";
import TaskStats from "./tasks/TaskStats";

const Tasks = () => {
  const [tasksData, setTasksData] = useState({
    tasks: [],
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 0
  });
  
  const [loading, setLoading] = useState(true);
  const [optimisticUpdates, setOptimisticUpdates] = useState({});
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  // Helper functions
  const formatDate = useCallback((dateString) => {
    if (!dateString) return "No date";
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return "Today";
    if (diffDays === 2) return "Yesterday";
    if (diffDays <= 7) return `${diffDays - 1} days ago`;
    
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  }, []);

  const getStatusColor = useCallback((status) => {
    switch(status) {
      case "pending": return "#ffc107";
      case "in_progress": return "#0d6efd";
      case "done": return "#198754";
      default: return "#6c757d";
    }
  }, []);

  const getStatusText = useCallback((status) => {
    return status ? status.replace("_", " ").toUpperCase() : "";
  }, []);

  const getFormattedStatusText = useCallback((status) => {
    switch(status) {
      case "pending": return "Pending";
      case "in_progress": return "In Progress";
      case "done": return "Completed";
      default: return status || "";
    }
  }, []);

  const getStatusBadgeVariant = useCallback((status) => {
    switch(status) {
      case "pending": return "warning";
      case "in_progress": return "primary";
      case "done": return "success";
      default: return "secondary";
    }
  }, []);
  const getTaskWithOptimisticUpdate = useCallback((task) => {
    if (optimisticUpdates[task.id]) {
      return { ...task, ...optimisticUpdates[task.id] };
    }
    return task;
  }, [optimisticUpdates]);
  const tasksWithOptimisticUpdates = useMemo(() => 
    tasksData.tasks.map(task => getTaskWithOptimisticUpdate(task)),
    [tasksData.tasks, getTaskWithOptimisticUpdate]
  );
  const stats = useMemo(() => ({
    pending: tasksWithOptimisticUpdates.filter(task => task.status === "pending").length,
    in_progress: tasksWithOptimisticUpdates.filter(task => task.status === "in_progress").length,
    done: tasksWithOptimisticUpdates.filter(task => task.status === "done").length,
    total: tasksWithOptimisticUpdates.length
  }), [tasksWithOptimisticUpdates]);

  const getStatusPercentage = useCallback((status) => {
    if (stats.total === 0) return 0;
    return Math.round((stats[status] / stats.total) * 100);
  }, [stats]);

  const fetchTasks = useCallback(async (page = tasksData.page, limit = tasksData.limit) => {
    try {
      setLoading(true);
      setError("");
      
      const res = await api.get(`/tasks?page=${page}&limit=${limit}`);
      
      setTasksData({
        tasks: res.data.tasks || [],
        total: res.data.total || 0,
        page: res.data.page || 1,
        limit: res.data.limit || limit,
        totalPages: res.data.totalPages || 1
      });
            setOptimisticUpdates({});
      
    } catch (err) {
      console.error("Fetch tasks error:", err);
      setError(err.response?.data?.message || "Failed to fetch tasks");
    } finally {
      setLoading(false);
    }
  }, [tasksData.page, tasksData.limit]);

  const handleAddTask = useCallback(async (newTaskData) => {
    const tempId = `temp-${Date.now()}`;
    const newTask = {
      id: tempId,
      ...newTaskData,
      status: "pending",
      created_at: new Date().toISOString(),
      isOptimistic: true
    };
    
    try {
      setTasksData(prev => ({
        ...prev,
        tasks: [newTask, ...prev.tasks],
        total: prev.total + 1
      }));
      
      setShowModal(false);
      setSuccessMessage("Task added successfully!");
      
      const response = await api.post("/tasks", newTaskData);
      const createdTask = response.data.task;
      
      setTasksData(prev => ({
        ...prev,
        tasks: prev.tasks.map(task => 
          task.id === tempId ? createdTask : task
        )
      }));
      
      setTimeout(() => setSuccessMessage(""), 4000);
      
    } catch (err) {
  
      setTasksData(prev => ({
        ...prev,
        tasks: prev.tasks.filter(task => task.id !== tempId),
        total: prev.total - 1
      }));
      
      setError(err.response?.data?.message || "Failed to add task");
    }
  }, []);

  const handleUpdateStatus = useCallback(async (id, newStatus) => {
    const task = tasksData.tasks.find(t => t.id === id);
    if (!task) return;
    
    const originalStatus = task.status;
    
    try {
    
      setOptimisticUpdates(prev => ({
        ...prev,
        [id]: { status: newStatus, isUpdating: true }
      }));
      
      
      await api.put(`/tasks/${id}`, { status: newStatus });
      
      
      setTasksData(prev => ({
        ...prev,
        tasks: prev.tasks.map(t =>
          t.id === id ? { ...t, status: newStatus } : t
        )
      }));
      
     
      setOptimisticUpdates(prev => {
        const newUpdates = { ...prev };
        delete newUpdates[id];
        return newUpdates;
      });
      
      setSuccessMessage(`Task status updated to ${getFormattedStatusText(newStatus)}`);
      setTimeout(() => setSuccessMessage(""), 2000);
      
    } catch (err) {
      
      setOptimisticUpdates(prev => {
        const newUpdates = { ...prev };
        delete newUpdates[id];
        return newUpdates;
      });
      
      setError(err.response?.data?.message || "Failed to update task");
    }
  }, [tasksData.tasks, getFormattedStatusText]);

  const handleDeleteTask = useCallback(async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }
    
    const deletedTask = tasksData.tasks.find(task => task.id === id);
    if (!deletedTask) return;
    
    try {
    
      setTasksData(prev => ({
        ...prev,
        tasks: prev.tasks.filter(task => task.id !== id),
        total: prev.total - 1
      }));
      
      
      await api.delete(`/tasks/${id}`);
      
      setSuccessMessage("Task deleted successfully!");
      setTimeout(() => setSuccessMessage(""), 2000);
      
    } catch (err) {
     
      setTasksData(prev => ({
        ...prev,
        tasks: [...prev.tasks, deletedTask],
        total: prev.total + 1
      }));
      
      setError(err.response?.data?.message || "Failed to delete task");
    }
  }, [tasksData.tasks]);

  const handlePageChange = useCallback((newPage) => {
    if (newPage >= 1 && newPage <= tasksData.totalPages) {
      fetchTasks(newPage, tasksData.limit);
    }
  }, [fetchTasks, tasksData.totalPages, tasksData.limit]);

  const handleItemsPerPageChange = useCallback((newLimit) => {
    fetchTasks(1, newLimit);
  }, [fetchTasks]);

  
  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="container-fluid p-4">
      <div className="row mb-5 align-items-center">
        <div className="col">
          <h1 className="fw-bold display-5 mb-1">TaskFlow</h1>
          <p className="text-muted">Manage your tasks efficiently</p>
        </div>
        <div className="col-auto">
          <button 
            type="button"
            className="btn btn-primary btn-lg px-4 py-3 fw-bold"
            onClick={() => setShowModal(true)}
            disabled={loading}
          >
            <i className="bi bi-plus-lg me-2"></i>
            Add New Task
          </button>
        </div>
      </div>

      {successMessage && (
        <div className="alert alert-success alert-dismissible fade show mb-4">
          <i className="bi bi-check-circle-fill me-2"></i>
          {successMessage}
          <button 
            type="button" 
            className="btn-close"
            onClick={() => setSuccessMessage("")}
            aria-label="Close"
          />
        </div>
      )}

      {/* Add Task Modal */}
      <AddTaskForm 
        show={showModal}
        onAddTask={handleAddTask}
        onClose={() => setShowModal(false)}
      />

      <div className="row">
        <div className="col-md-4 mb-4 mb-md-0">
          <TaskStats
            totalTasks={tasksData.total}
            pendingCount={stats.pending}
            inProgressCount={stats.in_progress}
            doneCount={stats.done}
            getStatusPercentage={getStatusPercentage}
            getStatusColor={getStatusColor}
            getFormattedStatusText={getFormattedStatusText}
            getStatusBadgeVariant={getStatusBadgeVariant}
          />
        </div>

        <div className="col-md-8">
          <div className="card shadow-sm h-100">
            <div className="card-body d-flex flex-column">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h5 className="card-title fw-bold mb-0">
                  <i className="bi bi-list-task me-2"></i>
                  All Tasks
                  {Object.keys(optimisticUpdates).length > 0 && (
                    <span className="ms-2 badge bg-info">
                      <i className="bi bi-arrow-clockwise me-1"></i>
                      Syncing...
                    </span>
                  )}
                </h5>
                <div className="d-flex gap-2">
                  <span className="badge bg-warning">
                    {stats.pending} Pending
                  </span>
                  <span className="badge bg-primary">
                    {stats.in_progress} In Progress
                  </span>
                  <span className="badge bg-success">
                    {stats.done} Completed
                  </span>
                </div>
              </div>
              
              <div className="flex-grow-1">
                <TaskList
                  tasks={tasksWithOptimisticUpdates}
                  loading={loading}
                  optimisticUpdates={optimisticUpdates}
                  onUpdateStatus={handleUpdateStatus}
                  onDelete={handleDeleteTask}
                  formatDate={formatDate}
                  getStatusColor={getStatusColor}
                  getStatusText={getStatusText}
                  getFormattedStatusText={getFormattedStatusText}
                  getStatusBadgeVariant={getStatusBadgeVariant}
                />
              </div>
              
              {tasksData.tasks.length > 0 && (
                <Pagination
                  currentPage={tasksData.page}
                  totalPages={tasksData.totalPages}
                  totalItems={tasksData.total}
                  itemsPerPage={tasksData.limit}
                  onPageChange={handlePageChange}
                  onItemsPerPageChange={handleItemsPerPageChange}
                  loading={loading}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {error && (
        <div className="alert alert-danger alert-dismissible fade show position-fixed bottom-0 end-0 m-3 shadow-lg">
          <div className="d-flex align-items-center">
            <i className="bi bi-exclamation-triangle-fill me-2"></i>
            <div>
              <strong>Error:</strong> {error}
            </div>
          </div>
          <button 
            type="button" 
            className="btn-close"
            onClick={() => setError("")}
            aria-label="Close"
          />
        </div>
      )}
    </div>
  );
};

export default Tasks;