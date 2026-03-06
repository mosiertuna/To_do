import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Edit } from "lucide-react";

const EditTask = ({ task, onEdit }) => {
    const [title, setTitle] = useState(task.title);
    const [description, setDescription] = useState(task.description || "");
    const [status, setStatus] = useState(task.status);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        setTitle(task.title);
        setDescription(task.description || "");
        setStatus(task.status);
    }, [task]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (title.trim()) {
            onEdit(task._id, title.trim(), description.trim(), status);
            setOpen(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button
                    variant="ghost"
                    size="icon"
                    className="flex-shrink-0 transition-colors size-8 text-gray-500 hover:text-blue-500"
                >
                    <Edit className="size-4" />
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Edit Task</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        type="text"
                        placeholder="Task title..."
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="border-blue-200 focus:border-blue-500"
                    />
                    <Input
                        type="text"
                        placeholder="Description (optional)..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="border-blue-200 focus:border-blue-500"
                    />
                    <div className="flex items-center space-x-2">
                        <input
                            type="checkbox"
                            id="completed"
                            checked={status === 'completed'}
                            onChange={(e) => setStatus(e.target.checked ? 'completed' : 'active')}
                            className="w-4 h-4"
                        />
                        <label htmlFor="completed" className="text-sm font-medium">
                            Mark as completed
                        </label>
                    </div>
                    <div className="flex justify-end gap-2">
                        <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                            Cancel
                        </Button>
                        <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">
                            Save Changes
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default EditTask;