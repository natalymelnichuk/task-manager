
import React from "react";
import type { TaskFilterProps, TaskStatus } from "../../types";

export const TaskFilter: React.FC<TaskFilterProps> = ({onFilterChange}) => {
    return (
        <div>
            <div>
                <label>
                    Status:{' '}
                    <select 
                        onChange={(e) => {
                            const value = e.target.value;

                            onFilterChange({
                                status: value === 'all' ? undefined : (value as TaskStatus),

                            });
                        }}
                    >
                        <option value="all">All optoins</option>
                        <option value="pending">Pending</option>
                        <option value="in-progress">In Progress</option>
                        <option value="completed">Completed</option>
                    </select>
                </label>
            </div>
            <div>
                <label>
                    Priority:{' '}
                    <select 
                        onChange={(e) => {
                            const value = e.target.value;

                            onFilterChange({
                                priority: value === 'all' ? undefined : (value as 'low' | 'medium' | 'high'),
                            });
                        }}
                    >
                        <option value="all">All Priorities</option>
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                    </select>
                </label>
            </div>
        </div>
    );
}