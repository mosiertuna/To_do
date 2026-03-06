import Task from "../models/Task.js";

export const getallTasks = async (req, res) => {
    try {
        const { filter = 'all', page = 1, limit = 10, search = '', dateFilter = '' } = req.query;
        const skip = (page - 1) * limit;

        const matchConditions = [];
        if (filter !== 'all') matchConditions.push({ status: filter });
        if (search) matchConditions.push({
            $or: [
                { title: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } }
            ]
        });

        // Date filter logic
        if (dateFilter) {
            const now = new Date();
            let startDate, endDate;
            switch (dateFilter) {
                case 'today':
                    startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
                    endDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
                    break;
                case 'week':
                    const weekStart = new Date(now);
                    weekStart.setDate(now.getDate() - now.getDay());
                    startDate = new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate());
                    endDate = new Date(startDate);
                    endDate.setDate(startDate.getDate() + 7);
                    break;
                case 'month':
                    startDate = new Date(now.getFullYear(), now.getMonth(), 1);
                    endDate = new Date(now.getFullYear(), now.getMonth() + 1, 1);
                    break;
            }
            if (startDate && endDate) {
                matchConditions.push({ createdAt: { $gte: startDate, $lt: endDate } });
            }
        }

        const pipeline = [
            {
                $facet: {
                    tasks: [
                        ...(matchConditions.length > 0 ? [{ $match: matchConditions.length === 1 ? matchConditions[0] : { $and: matchConditions } }] : []),
                        { $sort: { createdAt: -1 } },
                        { $skip: skip },
                        { $limit: parseInt(limit) }
                    ],
                    stats: [
                        ...(matchConditions.length > 0 ? [{ $match: matchConditions.length === 1 ? matchConditions[0] : { $and: matchConditions } }] : []),
                        {
                            $group: {
                                _id: null,
                                total: { $sum: 1 },
                                active: { $sum: { $cond: [{ $eq: ['$status', 'active'] }, 1, 0] } },
                                completed: { $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] } }
                            }
                        }
                    ]
                }
            }
        ];

        const result = await Task.aggregate(pipeline);
        const data = result[0];

        res.status(200).json({
            tasks: data.tasks,
            stats: data.stats[0] || { total: 0, active: 0, completed: 0 },
            pagination: {
                page: parseInt(page),
                limit: parseInt(limit),
                total: data.stats[0]?.total || 0
            }
        });
    } catch (error) {
        console.error("Loi khi goi getallTasks:", error);
        res.status(500).json({ message: "Loi server" });
    }
};

export const createdTask = async (req, res) => {
    try {
        const { title, description } = req.body;
        if (!title || title.trim() === '') {
            return res.status(400).json({ message: "Title is required" });
        }
        const task = new Task({ title: title.trim(), description: description?.trim() || '' });

        const newTask = await task.save();
        res.status(201).json(newTask);

    } catch (error) {
        console.error("Loi khi goi createdTask:", error);
        res.status(500).json({ message: "Loi server" });
    }
};

export const updateTask = async (req, res) => {
    try {
        const { title, description, status, completedAt } = req.body;
        const updateTask = await Task.findByIdAndUpdate(
            req.params.id,
            {
                title,
                description,
                status,
                completedAt: status === 'completed' ? new Date() : null
            },
            { returnDocument: 'after' }
        );

        if (!updateTask) {
            return res.status(404).json({ message: "Khong tim thay task" });
        }
        res.status(200).json(updateTask);


    } catch (error) {
        console.error("Loi khi goi updateTask:", error);
        res.status(500).json({ message: "Loi server" });
    }
};

export const deleteTask = async (req, res) => {
    try {
        const deletedTask = await Task.findByIdAndDelete(req.params.id);
        if (!deletedTask) {
            return res.status(404).json({ message: "Khong tim thay task" });
        }
        res.status(200).json({ message: "Task deleted successfully" });
    } catch (error) {
        console.error("Loi khi goi deleteTask:", error);
        res.status(500).json({ message: "Loi server" });
    }
};