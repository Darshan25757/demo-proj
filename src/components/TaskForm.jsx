import React, { useState } from 'react';

function TaskForm({ onAddTask }) {
  const [taskText, setTaskText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!taskText.trim()) return;
    onAddTask(taskText.trim());
    setTaskText('');
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="task-input-wrapper">
        <input
          type="text"
          className="task-input"
          placeholder="What needs to be done?"
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
          maxLength={100}
        />
      </div>
      <button type="submit" className="btn-add">
        Add Task
      </button>
    </form>
  );
}

export default TaskForm;
