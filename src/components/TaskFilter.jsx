import React from 'react';

function TaskFilter({ currentFilter, onFilterChange, activeCount }) {
  return (
    <div className="task-filter-container">
      <div className="task-filters">
        <button
          className={`filter-btn ${currentFilter === 'all' ? 'active' : ''}`}
          onClick={() => onFilterChange('all')}
        >
          All
        </button>
        <button
          className={`filter-btn ${currentFilter === 'active' ? 'active' : ''}`}
          onClick={() => onFilterChange('active')}
        >
          Active
        </button>
        <button
          className={`filter-btn ${currentFilter === 'completed' ? 'active' : ''}`}
          onClick={() => onFilterChange('completed')}
        >
          Completed
        </button>
      </div>
      <span className="task-stats">
        {activeCount} {activeCount === 1 ? 'task' : 'tasks'} left
      </span>
    </div>
  );
}

export default TaskFilter;
