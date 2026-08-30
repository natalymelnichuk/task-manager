
import React from "react";
import type { TaskItemProps, TaskStatus } from "../../types";

export const TaskItem: React.FC<TaskItemProps> = ({
    task,
    onStatusChange,
    onDelete,
}) => {
    return (
        <div>
            <h3>{task.title}</h3>
            <p>{task.description}</p>

            <div>
                <span><strong>Priority:</strong>{task.priority}</span>
                <span><strong>Due:</strong>{task.dueDate}</span>
            </div>

            <div>
                <label htmlFor={task.status}>
                    Status: {' '}
                    <select 
                        value={task.status}
                        onChange={(e) => onStatusChange(task.id, e.target.value as TaskStatus)}
                    >
                        <option value="pending">Pending</option>
                        <option value="in-progress">In Progress</option>
                        <option value="completed">Completed</option>
                    </select>
                </label>

                <button
                    onClick={() => onDelete(task.id)}
                >
                    Delete
                </button>
            </div>
        </div>
    )
}