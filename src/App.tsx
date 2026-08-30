
import React, { useState } from 'react';
import { TaskList } from './components/TaskList/TaskList';
import type { Task, TaskStatus } from './types';

const initialTasks: Task[] = [
  {
    id: '1',
    title: 'Learn React and TypeScript',
    description: 'Make notes from Canvas lessons and watch video',
    status: 'in-progress',
    priority: 'high',
    dueDate: '2026-08-30',
  },
  {
    id: '2',
    title: 'Complete SBA and KBA',
    description: 'Check all the requirements, go through the task and then complete',
    status: 'pending',
    priority: 'medium',
    dueDate: '2026-09-01',
  },
  {
    id: '3',
    title: 'Take a rest',
    description: 'Do nothing regarding React for at least 30 minutes',
    status: 'completed',
    priority: 'low',
    dueDate: '2026-08-28',
  },
]

export const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const handleStatusChange = (taskId: string, newStatus: TaskStatus) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    );
  }

  const handleDelete = (taskId: string) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-center p-8">Task Manager</h1>
      <TaskList
        tasks={tasks}
        onStatusChange={handleStatusChange}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;