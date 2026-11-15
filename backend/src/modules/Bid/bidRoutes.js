
const express = require("express");
const router = express.Router();

const bidController = require("./bidController");

// Create a new bid
router.post("/", bidController.createBid);

// Get all bids
router.get("/", bidController.getAllBids);

// Get bid by ID
router.get("/:id", bidController.getBidById);

// Update bid status
router.patch("/:id/status", bidController.updateBidStatus);

// Delete a bid
router.delete("/:id", bidController.deleteBid);

module.exports = router;
