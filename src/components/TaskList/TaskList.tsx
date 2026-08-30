
import React, { useState } from "react";
import type { TaskListProps, TaskStatus } from "../../types";
import { TaskItem } from "../TaskItem/TaskItem";
import { TaskFilter } from "../TaskFilter/TaskFilter";

export const TaskList: React.FC<TaskListProps> = ({
    tasks,
    onStatusChange,
    onDelete,
}) => {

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

    return (
        <div>
            <TaskFilter 
                onFilterChange={(newFilters) =>
                    setFilter((prev) => ({...prev, ...newFilters}))
                }
            />

            {filteredTasks.length === 0 ? (
                <p className="text-slate-500 text-base font-medium p-12 bg-slate-50 rounded-xl border border-dashed border-slate-300">No tasks were found.</p>
            ) : (
                filteredTasks.map((task) => (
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