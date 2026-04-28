const express = require("express");

const router = express.Router();

const jobController = require("../controllers/jobController");

router.get("/", jobController.getJobs);

router.post("/", jobController.createJob);

router.get("/my-jobs", jobController.getMyJobs);

module.exports = router;