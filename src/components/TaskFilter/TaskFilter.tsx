
import React from "react";
import type { TaskFilterProps, TaskStatus } from "../../types";

export const TaskFilter: React.FC<TaskFilterProps> = ({onFilterChange}) => {
    return (
        <div className="bg-slate-100 p-4 rounded-xl mb-6 flex flex-wrap gap-4 items-center">
            <div className="flex-1 min-w-[200px]">
                <label htmlFor="filter-status" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                    Status:{' '}
                    <select 
                        id="filter-status"
                        name="filterStatus"
                        onChange={(e) => {
                            const value = e.target.value;

                            onFilterChange({
                                status: value === 'all' ? undefined : (value as TaskStatus),

                            });
                        }}
                        className="w-full bg-white border border-slate-300 text-slate-800 text-sm rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                    >
                        <option value="all">All optoins</option>
                        <option value="pending">Pending</option>
                        <option value="in-progress">In Progress</option>
                        <option value="completed">Completed</option>
                    </select>
                </label>
            </div>
            <div className="flex-1 min-w-[200px]">
                <label htmlFor="filter-priority" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                    Priority:{' '}
                    <select 
                        id="filter-priority"
                        name="filterPriority"
                        onChange={(e) => {
                            const value = e.target.value;

                            onFilterChange({
                                priority: value === 'all' ? undefined : (value as 'low' | 'medium' | 'high'),
                            });
                        }}
                        className="w-full bg-white border border-slate-300 text-slate-800 text-sm rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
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