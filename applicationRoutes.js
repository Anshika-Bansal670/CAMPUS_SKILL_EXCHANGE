const express = require("express");
const router = express.Router();

const applicationController = require("../controllers/applicationController");

// Apply for a job
router.post("/apply", applicationController.applyJob);

// Shortlist an application
router.patch("/shortlist", applicationController.shortlist);

module.exports = router;