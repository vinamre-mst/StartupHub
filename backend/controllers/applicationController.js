const Application = require("../models/Application");
const Startup = require("../models/Startup");
const asyncHandler = require("express-async-handler");

// CREATE APPLICATION
const createApplication = asyncHandler(async (req, res) => {
  const application = await Application.create({
    user: req.user.id,
    startup: req.body.startupId,
    message: req.body.message || ""
  });

  res.status(201).json({
    message: "Application sent successfully 🚀",
    application
  });
});

// GET MY APPLICATIONS (Applicant)
const getMyApplications = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 10;
  const skip = (page - 1) * limit;

  const applications = await Application.find({ user: req.user.id })
    .populate("startup")
    .skip(skip)
    .limit(limit)
    .lean();

  res.status(200).json(applications);
});

// GET APPLICATIONS FOR STARTUP (Founder)
const getStartupApplications = asyncHandler(async (req, res) => {
  const startup = await Startup.findById(req.params.startupId);

  if (!startup) {
    res.status(404);
    throw new Error("Startup not found");
  }

  if (startup.founder.toString() !== req.user.id) {
    res.status(403);
    throw new Error("Not authorized to view these applications");
  }

  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 10;
  const skip = (page - 1) * limit;

  const applications = await Application.find({ startup: req.params.startupId })
    .populate("user", "name email")
    .populate("startup", "name category")
    .skip(skip)
    .limit(limit)
    .lean();

  res.status(200).json(applications);
});

// UPDATE APPLICATION STATUS
const updateApplicationStatus = asyncHandler(async (req, res) => {
  const application = await Application.findById(req.params.id).populate("startup");

  if (!application) {
    res.status(404);
    throw new Error("Application not found");
  }

  if (application.startup.founder.toString() !== req.user.id) {
    res.status(403);
    throw new Error("Not authorized to update this application");
  }

  const updatedApplication = await Application.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );

  res.status(200).json({
    message: "Application status updated successfully ✅",
    application: updatedApplication
  });
});

module.exports = {
  createApplication,
  getMyApplications,
  getStartupApplications,
  updateApplicationStatus
};