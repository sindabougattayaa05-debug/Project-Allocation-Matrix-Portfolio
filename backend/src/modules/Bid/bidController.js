
const Bid = require("./Bid");
const { v4: uuidv4 } = require("uuid");
const Job = require("../jobs/job.model");
// ===============================
// CREATE BID
// ===============================
exports.createBid = async (req, res) => {
     console.log("CREATE BID REQUEST RECEIVED");
    console.log("BODY:", req.body);
    try {
        const { jobId, studentId, message, price } = req.body;

        const stringJobId = String(jobId || "").trim();
        const numericPrice = Number(price);

        if (
            !stringJobId ||
            !studentId ||
            typeof message !== "string" ||
            !message.trim() ||
            !Number.isFinite(numericPrice) ||
            numericPrice <= 0
        ) {
            return res.status(400).json({
                message: "jobId, studentId, message and valid price are required"
            });
        }

        const bid = await Bid.create({
            id: uuidv4(),
            jobId: stringJobId,
            studentId: String(studentId),
            message: message.trim(),
            price: numericPrice,
            status: "PENDING"
        });

        return res.status(201).json({
            message: "Bid created successfully",
            data: bid
        });

    } catch (error) {
        console.error("Create bid error:", error);

        return res.status(500).json({
            message: "Error creating bid",
            error: error.message
        });
    }
};


// ===============================
// GET ALL BIDS
// ===============================
exports.getAllBids = async (req, res) => {
    try {
        const bids = await Bid.findAll({
            order: [["createdAt", "DESC"]]
        });

        return res.status(200).json({
            success: true,
            count: bids.length,
            data: bids
        });

    } catch (error) {
        console.error("Get bids error:", error);

        return res.status(500).json({
            message: "Error retrieving bids",
            error: error.message
        });
    }
};


// ===============================
// GET BID BY ID
// ===============================
exports.getBidById = async (req, res) => {
    try {
        const { id } = req.params;

        const bid = await Bid.findByPk(id);

        if (!bid) {
            return res.status(404).json({
                message: "Bid not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: bid
        });

    } catch (error) {
        console.error("Get bid error:", error);

        return res.status(500).json({
            message: "Error retrieving bid",
            error: error.message
        });
    }
};


// ===============================
// UPDATE BID STATUS
// ===============================


exports.updateBidStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const allowedStatuses = [
            "ACCEPTED",
            "REJECTED",
            "COMPLETED"
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid bid status"
            });
        }

        const bid = await Bid.findByPk(id);

        if (!bid) {
            return res.status(404).json({
                message: "Bid not found"
            });
        }

        if (bid.status === "COMPLETED") {
            return res.status(400).json({
                message: "Completed bid cannot be modified"
            });
        }

        if (status === "COMPLETED" && bid.status !== "ACCEPTED") {
            return res.status(400).json({
                message: "Only accepted bids can be completed"
            });
        }

        let job = null;

        // Check associated job before completing the bid
        if (status === "COMPLETED") {
            job = await Job.findByPk(bid.jobId);

            if (!job) {
                return res.status(404).json({
                    message: "Associated job not found"
                });
            }
        }

        // Update bid status
        bid.status = status;
        await bid.save();

        // Complete the associated job
        if (status === "COMPLETED") {
            job.status = "completed";
            await job.save();
        }

        return res.status(200).json({
            message: "Bid status updated successfully",
            data: bid
        });

    } catch (error) {
        console.error("Update bid status error:", error);

        return res.status(500).json({
            message: "Error updating bid status",
            error: error.message
        });
    }
};

// ===============================
// DELETE BID
// ===============================
exports.deleteBid = async (req, res) => {
    try {
        const { id } = req.params;

        const bid = await Bid.findByPk(id);

        if (!bid) {
            return res.status(404).json({
                message: "Bid not found"
            });
        }

        await bid.destroy();

        return res.status(200).json({
            message: "Bid deleted successfully"
        });

    } catch (error) {
        console.error("Delete bid error:", error);

        return res.status(500).json({
            message: "Error deleting bid",
            error: error.message
        });
    }
};


