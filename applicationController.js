const { readData, writeData } = require("../utils/fileUtils");
const { v4: uuidv4 } = require("uuid");

const APPLICATIONS_FILE = "./data/applications.json";

exports.applyJob = (req, res) => {
  const { jobId, userId } = req.body;

  const applications = readData(APPLICATIONS_FILE);

  const newApplication = {
    id: "APP-" + uuidv4(),
    jobId,
    userId,
    status: "applied"
  };

  applications.push(newApplication);

  writeData(APPLICATIONS_FILE, applications);

  res.json(newApplication);
};






exports.shortlist = (req, res) => {
  const { applicationId } = req.body;

  const applications = readData(APPLICATIONS_FILE);

  const app = applications.find((a) => a.id === applicationId);

  if (!app) {
    return res.status(404).json({ message: "Application not found" });
  }

  app.status = "shortlisted";

  writeData(APPLICATIONS_FILE, applications);

  res.json(app);
};