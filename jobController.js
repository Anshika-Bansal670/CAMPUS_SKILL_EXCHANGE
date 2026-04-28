const { readData, writeData } = require("../utils/fileUtils");
const { v4: uuidv4 } = require("uuid");

const JOBS_FILE = "./data/jobs.json";


// GET ALL JOBS (Seeker)
exports.getJobs = (req, res) => {
  const jobs = readData(JOBS_FILE);
  res.json(jobs);
};


// CREATE JOB (Employer)
exports.createJob = (req, res) => {

  const { title, description, employerId } = req.body;

  const jobs = readData(JOBS_FILE);

  const newJob = {
    id: "JOB-" + uuidv4(),
    title,
    description,
    employerId
  };

  jobs.push(newJob);

  writeData(JOBS_FILE, jobs);

  res.json(newJob);
};


// GET MY JOBS (Employer)
exports.getMyJobs = (req, res) => {

  const { employerId } = req.query;

  const jobs = readData(JOBS_FILE);

  const myJobs = jobs.filter(job => job.employerId === employerId);

  res.json(myJobs);
};