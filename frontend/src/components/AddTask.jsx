import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Plus } from "lucide-react";
import React, { useState } from "react";

export const AddTask = ({ onAddTask }) => {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (title.trim()) {
            onAddTask(title.trim(), description.trim());
            setTitle("");
            setDescription("");
        }
    };

    return (
        <Card className="p-6 border-0 bg-gradient-to-r from-blue-50 to-blue-100 shadow-lg">
            <form onSubmit={handleSubmit} className="space-y-3">
                <Input
                    type="text"
                    placeholder="Add a new task..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="h-12 text-base bg-white border-blue-200 focus:border-blue-500 focus:ring-blue-200"
                />
                <Input
                    type="text"
                    placeholder="Description (optional)..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="h-12 text-base bg-white border-blue-200 focus:border-blue-500 focus:ring-blue-200"
                />
                <Button
                    type="submit"
                    className="w-full px-6 bg-blue-600 hover:bg-blue-700 text-white"
                    disabled={!title.trim()}
                >
                    <Plus className="size-5" />
                    Add Task
                </Button>
            </form>
        </Card>
    );
};

export default AddTask;