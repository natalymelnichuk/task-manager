
import React, { useState } from "react";
import type { TaskListProps, TaskStatus } from "../../types";
import { TaskItem } from "../TaskItem/TaskItem";
import { TaskFilter } from "../TaskFilter/TaskFilter";

export const TaskList: React.FC<TaskListProps> = ({
    tasks,
    onStatusChange,
    onDelete,
}) => {

    const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

    const [filters, setFilter] = useState<{
        status?: TaskStatus;
        priority?: 'low' | 'medium' | 'high';
    }>({});

    const filteredTasks = tasks.filter((task) => {
        if (filters.status && task.status !== filters.status) {
            return false;
        }

        if (filters.priority && task.priority !== filters.priority) {
            return false;
        }

        return true;
    });

    const sortedTasks = [...filteredTasks].sort((a, b) => {
        const dateA = new Date(a.dueDate).getTime();
        const dateB = new Date(b.dueDate).getTime();
        return sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
    })

    return (
        <div>
            <TaskFilter 
                onFilterChange={(newFilters) =>
                    setFilter((prev) => ({...prev, ...newFilters}))
                }
            />

            <div className="flex justify-end mb-4">
                <button
                onClick={() => setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'))}
                className="px-3 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                >
                Sort by Date: {sortOrder === 'asc' ? 'Oldest First' : 'Newest First'}
                </button>
            </div>

            {sortedTasks.length === 0 ? (
                <p className="text-slate-500 text-base font-medium p-12 bg-slate-50 rounded-xl border border-dashed border-slate-300">No tasks were found.</p>
            ) : (
                sortedTasks.map((task) => (
                <TaskItem 
                    key={task.id}
                    task={task}
                    onStatusChange={onStatusChange}
                    onDelete={onDelete}
                />
            ))
            )}
        </div>
    )
}