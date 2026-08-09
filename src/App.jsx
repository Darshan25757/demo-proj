import React, { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskFilter from './components/TaskFilter';
import TaskList from './components/TaskList';

const LOCAL_STORAGE_KEY = 'taskflow_tasks';

const initialSampleTasks = [
  { id: 1, text: 'Welcome to TaskFlow! 👋', completed: false },
  { id: 2, text: 'Click a task to mark it as completed', completed: false },
  { id: 3, text: 'Filter tasks using the controls below', completed: true }
];

function App() {
  // Load tasks from localStorage or fall back to sample tasks
  const [tasks, setTasks] = useState(() => {
    try {
      const storedTasks = localStorage.getItem(LOCAL_STORAGE_KEY);
      return storedTasks ? JSON.parse(storedTasks) : initialSampleTasks;
    } catch (error) {
      console.error('Failed to load tasks from localStorage:', error);
      return initialSampleTasks;
    }
  });

  const [filter, setFilter] = useState('all');

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.error('Failed to save tasks to localStorage:', error);
    }
  }, [tasks]);

  // Handler to add a new task
  const handleAddTask = (text) => {
    const newTask = {
      id: Date.now(),
      text,
      completed: false
    };
    setTasks((prevTasks) => [newTask, ...prevTasks]);
  };

  // Handler to toggle completion status of a task
  const handleToggleComplete = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Handler to delete a task
  const handleDeleteTask = (id) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };

  // Compute filtered tasks
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true; // 'all'
  });

  // Count active tasks remaining
  const activeCount = tasks.filter((task) => !task.completed).length;

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">TaskFlow</h1>
        <p className="app-subtitle">Stay organized and productive</p>
      </header>

      <main>
        <TaskForm onAddTask={handleAddTask} />
        
        <TaskFilter
          currentFilter={filter}
          onFilterChange={setFilter}
          activeCount={activeCount}
        />

        <TaskList
          tasks={filteredTasks}
          onToggleComplete={handleToggleComplete}
          onDelete={handleDeleteTask}
          currentFilter={filter}
        />
      </main>
    </div>
  );
}

export default App;
