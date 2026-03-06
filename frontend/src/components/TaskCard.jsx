import React from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle, Circle, Trash2 } from "lucide-react";
import EditTask from "./EditTask";

const TaskCard = ({ task, onToggle, onDelete, onEdit }) => {
    const formatDate = (date) => {
        if (!date) return null;
        return new Date(date).toLocaleString();
    };

    return (
        <Card className="p-4 border-0 bg-gradient-to-r from-blue-50 to-blue-100 shadow-md">
            <div className="flex items-center gap-3">
                {/* Toggle Button */}
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onToggle(task._id)}
                    className="p-0 h-auto"
                >
                    {task.status === 'completed' ? (
                        <CheckCircle className="size-5 text-green-500" />
                    ) : (
                        <Circle className="size-5 text-gray-400" />
                    )}
                </Button>
                <div className="flex-1">
                    <h3 className={`font-medium ${task.status === 'completed' ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                        {task.title}
                    </h3>
                    {task.description && (
                        <p className="text-sm text-gray-600 mt-1">
                            {task.description}
                        </p>
                    )}
                    <div className="text-xs text-gray-500 mt-2 space-y-1">
                        <p>Created: {formatDate(task.createdAt)}</p>
                        <p>Completed: {task.completedAt ? formatDate(task.completedAt) : 'Not completed yet'}</p>
                    </div>
                </div>
                <Badge variant={task.status === 'completed' ? "secondary" : "default"} className={task.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}>
                    {task.status === 'completed' ? "Completed" : "Active"}
                </Badge>

                {/* Edit Button */}
                <EditTask task={task} onEdit={onEdit} />

                {/* Delete Button */}
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onDelete(task._id)}
                    className="flex-shrink-0 transition-colors size-8 text-gray-500 hover:text-red-500"
                >
                    <Trash2 className="size-4" />
                </Button>

            </div>
        </Card>
    );
};

export default TaskCard;
