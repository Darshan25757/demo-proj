import React from 'react';
import TaskItem from './TaskItem';

function TaskList({ tasks, onToggleComplete, onDelete, currentFilter }) {
  if (tasks.length === 0) {
    const getEmptyStateContent = () => {
      switch (currentFilter) {
        case 'active':
          return {
            emoji: '✨',
            title: 'No active tasks',
            desc: 'Looking clean! Ready to add something new?'
          };
        case 'completed':
          return {
            emoji: '🎯',
            title: 'No completed tasks',
            desc: 'Check off tasks to complete them.'
          };
        default:
          return {
            emoji: '🎉',
            title: 'All caught up!',
            desc: 'Enjoy your free time, or add a task above to get started.'
          };
      }
    };

    const emptyContent = getEmptyStateContent();

    return (
      <div className="empty-state">
        <div className="empty-icon">{emptyContent.emoji}</div>
        <h3 className="empty-title">{emptyContent.title}</h3>
        <p className="empty-desc">{emptyContent.desc}</p>
      </div>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggleComplete={onToggleComplete}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

export default TaskList;
