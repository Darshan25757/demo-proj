import React from 'react';

function TaskItem({ task, onToggleComplete, onDelete }) {
  return (
    <li className="task-item">
      <div className="task-item-content" onClick={() => onToggleComplete(task.id)}>
        <div className="custom-checkbox-wrapper">
          <input
            type="checkbox"
            className="hidden-checkbox"
            checked={task.completed}
            onChange={() => {}} // Controlled by clicking the wrapper div
          />
          <div className="checkbox-visual">
            <svg
              className="checkbox-icon"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="3"
                d="M5 13l4 4L19 7"
              ></path>
            </svg>
          </div>
        </div>
        <span className={`task-text ${task.completed ? 'completed' : ''}`}>
          {task.text}
        </span>
      </div>
      <button
        className="btn-delete"
        onClick={() => onDelete(task.id)}
        aria-label="Delete task"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="3 6 5 6 21 6"></polyline>
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
        </svg>
      </button>
    </li>
  );
}

export default TaskItem;
