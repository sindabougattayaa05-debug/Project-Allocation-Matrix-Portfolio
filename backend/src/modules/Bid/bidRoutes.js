
const express = require("express");
const router = express.Router();

const bidController = require("./bidController");

// CREATE BID
router.post("/", bidController.createBid);

// GET ALL BIDS
router.get("/", bidController.getAllBids);

// GET BID BY ID
router.get("/:id", bidController.getBidById);

// UPDATE BID STATUS
router.patch("/:id/status", bidController.updateBidStatus);

// DELETE BID
router.delete("/:id", bidController.deleteBid);

module.exports = router;
