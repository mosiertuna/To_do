import { Circle } from "lucide-react";
import React from "react";
import { Card } from "@/components/ui/card";

const TaskEmptyState = ({ filter }) => {
    return (
        <Card className="p-8 text-center border-0 bg-gradient-to-r from-blue-50 to-blue-100 shadow-md">
            <div className="space-y-3">
                <Circle className="size-12 mx-auto text-blue-400" />
                <div>
                    <h3 className="font-medium text-blue-700">
                        {filter === "active" ?
                            "No active tasks"
                            : filter === "completed" ?
                                "No completed tasks"
                                : "No tasks"}
                    </h3>

                    <p className="text-sm text-blue-600">
                        {
                            filter === 'all' ? "You have no tasks. Start by creating a new task!" :
                                `Change the filter to see tasks. ${filter === 'active' ? " You are done with all tasks." : " You have no completed tasks."}`
                        }
                    </p>
                </div>
            </div>
        </Card>
    );
};

export default TaskEmptyState;
