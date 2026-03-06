import DateTimeFilter from "@/components/DateTimeFilter";
import TaskList from "@/components/TaskList";
import TaskListPagination from "@/components/TaskListPagination";
import Header from "@/components/Header";
import AddTask from "@/components/AddTask";
import StatsAndFilters from "@/components/StatsAndFilters";
import Footer from "@/components/Footer";
import React, { useState, useEffect } from "react";
import api from "@/lib/axios";
import { toast } from "sonner";

const HomePage = () => {
    const [tasks, setTasks] = useState([]);
    const [stats, setStats] = useState({ total: 0, active: 0, completed: 0 });
    const [pagination, setPagination] = useState({ page: 1, limit: 3, total: 0 });
    const [filter, setFilter] = useState("all");
    const [search, setSearch] = useState("");
    const [dateFilter, setDateFilter] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchTasks();
    }, [filter, pagination.page, search, dateFilter]);

    const fetchTasks = async () => {
        try {
            setLoading(true);
            const response = await api.get(`/tasks?filter=${filter}&page=${pagination.page}&limit=${pagination.limit}&search=${encodeURIComponent(search)}&dateFilter=${dateFilter}`);
            setTasks(response.data.tasks);
            setStats(response.data.stats);
            setPagination(prev => ({ ...prev, total: response.data.pagination.total }));
        } catch (error) {
            console.error("Error fetching tasks:", error);
            toast.error("Failed to load tasks. Please try again later.");
        } finally {
            setLoading(false);
        }
    };

    const addTask = async (title, description) => {
        try {
            const response = await api.post("/tasks", { title, description });
            toast.success("Task added successfully!");
            fetchTasks(); // Refresh data
        } catch (error) {
            console.error("Error adding task:", error);
            toast.error("Failed to add task. Please try again.");
        }
    };

    const toggleTask = async (id) => {
        try {
            const task = tasks.find(t => t._id === id);
            const newStatus = task.status === 'completed' ? 'active' : 'completed';
            await api.put(`/tasks/${id}`, { status: newStatus });
            toast.success(`Task marked as ${newStatus}!`);
            fetchTasks(); // Refresh data
        } catch (error) {
            console.error("Error toggling task:", error);
            toast.error("Failed to update task. Please try again.");
        }
    };

    const deleteTask = async (id) => {
        try {
            await api.delete(`/tasks/${id}`);
            toast.success("Task deleted successfully!");
            fetchTasks(); // Refresh data
        } catch (error) {
            console.error("Error deleting task:", error);
            toast.error("Failed to delete task. Please try again.");
        }
    };

    const editTask = async (id, title, description, status) => {
        try {
            await api.put(`/tasks/${id}`, { title, description, status });
            toast.success("Task updated successfully!");
            fetchTasks(); // Refresh data
        } catch (error) {
            console.error("Error editing task:", error);
            toast.error("Failed to update task. Please try again.");
        }
    };

    const handlePageChange = (newPage) => {
        setPagination(prev => ({ ...prev, page: newPage }));
    };

    const handleFilterChange = (newFilter) => {
        setFilter(newFilter);
        setPagination(prev => ({ ...prev, page: 1 }));
    };

    const handleSearchChange = (newSearch) => {
        setSearch(newSearch);
        setPagination(prev => ({ ...prev, page: 1 }));
    };

    const handleDateFilter = (newDateFilter) => {
        setDateFilter(newDateFilter);
        setPagination(prev => ({ ...prev, page: 1 }));
    };

    return (
        <div className="min-h-screen w-full bg-blue-50 relative">
            {/* Blue Orb Grid Background */}
            <div
                className="absolute inset-0 z-0"
                style={{
                    background: "white",
                    backgroundImage: `
     linear-gradient(to right, rgba(59,130,246,0.15) 1px, transparent 1px),
     linear-gradient(to bottom, rgba(59,130,246,0.15) 1px, transparent 1px),
     radial-gradient(circle at 50% 60%, rgba(59,130,246,0.15) 0%, rgba(96,165,250,0.05) 40%, transparent 70%)
   `,
                    backgroundSize: "40px 40px, 40px 40px, 100% 100%",
                }}
            />
            {/* Your Content/Components */}
            <div className="container pt-8 mx-auto text-black relative z-10">
                <div className="w-full max-w-2xl p-6 mx-auto space-y-6">
                    {/* Header */}
                    <Header />

                    {/* Search */}
                    <div className="w-full max-w-2xl mx-auto">
                        <input
                            type="text"
                            placeholder="Search tasks..."
                            value={search}
                            onChange={(e) => handleSearchChange(e.target.value)}
                            className="w-full p-3 border border-blue-200 rounded-lg focus:border-blue-500 focus:ring-blue-200 bg-white"
                        />
                    </div>

                    {/* AddTask */}
                    <AddTask onAddTask={addTask} />

                    {/* StatsAndFilters */}
                    <StatsAndFilters
                        completedTasksCount={stats.completed}
                        activeTaskCount={stats.active}
                        filter={filter}
                        onFilterChange={handleFilterChange}
                    />

                    {/* TaskList */}
                    <TaskList
                        tasks={tasks}
                        loading={loading}
                        onToggle={toggleTask}
                        onDelete={deleteTask}
                        onEdit={editTask}
                        filter={filter}
                    />

                    {/* Pagination */}
                    <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
                        <TaskListPagination
                            currentPage={pagination.page}
                            totalPages={Math.ceil(pagination.total / pagination.limit)}
                            onPageChange={handlePageChange}
                        />
                        <DateTimeFilter onDateFilter={handleDateFilter} currentFilter={dateFilter} />
                    </div>

                    {/* Footer */}
                    <Footer />

                </div>
            </div>
        </div>
    );
};

export default HomePage;
