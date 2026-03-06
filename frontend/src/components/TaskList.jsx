import React from "react";
import TaskEmptyState from "./TaskEmptyState";
import TaskCard from "./TaskCard";

export const TaskList = ({ tasks, loading, onToggle, onDelete, onEdit, filter = "all" }) => {
    if (loading) {
        return <div className="text-center py-8">Loading tasks...</div>;
    }

    if (tasks.length === 0) {
        return <TaskEmptyState filter={filter} />;
    }

    return (
        <div className="space-y-3">
            {tasks.map(task => (
                <TaskCard
                    key={task._id}
                    task={task}
                    onToggle={onToggle}
                    onDelete={onDelete}
                    onEdit={onEdit}
                />
            ))}
        </div>
    );
};

export default TaskList;