
const Job = require("./job.model");
const { v4: uuidv4 } = require("uuid");

// ===============================
// CREATE JOB
// ===============================
const createJob = async (req, res) => {
    try {
        const {
            title,
            description,
            category,
            skills,
            budget,
            deadline,
            status,
            postedBy
        } = req.body;

        if (
            typeof title !== "string" ||
            title.trim().length < 3 ||
            typeof description !== "string" ||
            description.trim().length < 10 ||
            !Number.isFinite(Number(budget)) ||
            Number(budget) <= 0 ||
            !deadline
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide valid job information."
            });
        }

        const job = await Job.create({
            id: uuidv4(),
            title: title.trim(),
            description: description.trim(),
            category: category || "Other",
            skills: Array.isArray(skills) ? skills : [],
            budget: Number(budget),
            deadline,
            status: status || "open",
            postedBy: postedBy ? String(postedBy) : null
        });

        return res.status(201).json({
            success: true,
            message: "Job created successfully",
            data: job
        });

    } catch (error) {
        console.error("Create job error:", error);

        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


// ===============================
// GET ALL JOBS
// ===============================
const getAllJobs = async (req, res) => {
    try {
        const jobs = await Job.findAll({
            order: [["createdAt", "DESC"]]
        });

        return res.status(200).json({
            success: true,
            count: jobs.length,
            data: jobs
        });

    } catch (error) {
        console.error("Get all jobs error:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// ===============================
// GET MY JOBS
// ===============================
const getMyJobs = async (req, res) => {
    try {
        const { userId } = req.params;

        const jobs = await Job.findAll({
            where: {
                postedBy: String(userId)
            },
            order: [["createdAt", "DESC"]]
        });

        return res.status(200).json({
            success: true,
            count: jobs.length,
            data: jobs
        });

    } catch (error) {
        console.error("Get my jobs error:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// ===============================
// GET ONE JOB
// ===============================
const getJobById = async (req, res) => {
    try {
        const { id } = req.params;

        const job = await Job.findByPk(String(id));

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: job
        });

    } catch (error) {
        console.error("Get job error:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// ===============================
// UPDATE JOB
// ===============================
const updateJob = async (req, res) => {
    try {
        const { id } = req.params;

        const job = await Job.findByPk(String(id));

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found"
            });
        }

        const allowedFields = [
            "title",
            "description",
            "category",
            "skills",
            "budget",
            "deadline",
            "status"
        ];

        const updateData = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updateData[field] = req.body[field];
            }
        }

        await job.update(updateData);

        return res.status(200).json({
            success: true,
            message: "Job updated successfully",
            data: job
        });

    } catch (error) {
        console.error("Update job error:", error);

        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


// ===============================
// DELETE JOB
// ===============================
const deleteJob = async (req, res) => {
    try {
        const { id } = req.params;

        const job = await Job.findByPk(String(id));

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found"
            });
        }

        await job.destroy();

        return res.status(200).json({
            success: true,
            message: "Job deleted successfully"
        });

    } catch (error) {
        console.error("Delete job error:", error);

        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    createJob,
    getAllJobs,
    getMyJobs,
    getJobById,
    updateJob,
    deleteJob
};
