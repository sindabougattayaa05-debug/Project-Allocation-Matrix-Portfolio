

const Bid = require("./Bid");

//  Create a new bid
exports.createBid = async (req, res) => {
    try {
        const { message, price } = req.body;

        // Validate input
        if (
            !message ||
            typeof message !== "string" ||
            price === undefined ||
            price === null ||
            price === "" ||
            !Number.isFinite(Number(price)) ||
            Number(price) <= 0
        ) {
            return res.status(400).json({
                message: "Message and a valid price are required"
            });
        }

        // Create bid
        const bid = await Bid.create({
            message,
            price: Number(price)
        });

        return res.status(201).json({
            message: "Bid created successfully",
            bid
        });

    } catch (error) {
        return res.status(500).json({
            message: "Error creating bid",
            error: error.message
        });
    }
};


// Get all bids
exports.getAllBids = async (req, res) => {
    try {
        const bids = await Bid.findAll();

        return res.status(200).json(bids);

    } catch (error) {
        return res.status(500).json({
            message: "Error retrieving bids",
            error: error.message
        });
    }
};


//  Get bid by ID
exports.getBidById = async (req, res) => {
    try {
        const { id } = req.params;

        const bid = await Bid.findByPk(id);

        if (!bid) {
            return res.status(404).json({
                message: "Bid not found"
            });
        }

        return res.status(200).json(bid);

    } catch (error) {
        return res.status(500).json({
            message: "Error retrieving bid",
            error: error.message
        });
    }
};


//  Update bid status
exports.updateBidStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const allowedStatuses = [
            "PENDING",
            "ACCEPTED",
            "REJECTED"
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid status"
            });
        }

        const bid = await Bid.findByPk(id);

        if (!bid) {
            return res.status(404).json({
                message: "Bid not found"
            });
        }

        bid.status = status;
        await bid.save();

        return res.status(200).json({
            message: "Bid status updated successfully",
            bid
        });

    } catch (error) {
        return res.status(500).json({
            message: "Error updating bid",
            error: error.message
        });
    }
};


// delete a bid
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
        return res.status(500).json({
            message: "Error deleting bid",
            error: error.message
        });
    }
};
