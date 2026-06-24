const Startup = require("../models/Startup");
const asyncHandler = require("express-async-handler");

// CREATE STARTUP
const createStartup = asyncHandler(async (req, res) => {
  const { name, category, description, skills } = req.body;

  const startup = await Startup.create({
    name,
    category,
    description,
    skills,
    founder: req.user.id
  });

  res.status(201).json({
    message: "Startup created successfully 🚀",
    startup
  });
});

// GET ALL STARTUPS
const getStartups = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 10;
  const skip = (page - 1) * limit;

  const startups = await Startup.find()
    .populate("founder", "name email")
    .skip(skip)
    .limit(limit)
    .lean();

  res.status(200).json(startups);
});

// GET SINGLE STARTUP
const getStartupById = asyncHandler(async (req, res) => {
  const startup = await Startup.findById(req.params.id)
    .populate("founder", "name email")
    .lean();

  if (!startup) {
    res.status(404);
    throw new Error("Startup not found");
  }

  res.status(200).json(startup);
});

// GET MY STARTUPS (FOUNDER)
const getMyStartups = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 10;
  const skip = (page - 1) * limit;

  const startups = await Startup.find({ founder: req.user.id })
    .populate("founder", "name email")
    .skip(skip)
    .limit(limit)
    .lean();

  res.status(200).json(startups);
});

// UPDATE STARTUP
const updateStartup = asyncHandler(async (req, res) => {
  const startup = await Startup.findById(req.params.id);

  if (!startup) {
    res.status(404);
    throw new Error("Startup not found");
  }

  // owner check
  if (startup.founder.toString() !== req.user.id) {
    res.status(403);
    throw new Error("You are not allowed to update this startup");
  }

  const updatedStartup = await Startup.findByIdAndUpdate(
    req.params.id,
    {
      name: req.body.name,
      category: req.body.category,
      description: req.body.description,
      skills: req.body.skills
    },
    { new: true }
  );

  res.status(200).json({
    message: "Startup updated successfully 🚀",
    startup: updatedStartup
  });
});

// DELETE STARTUP
const deleteStartup = asyncHandler(async (req, res) => {
  const startup = await Startup.findById(req.params.id);

  if (!startup) {
    res.status(404);
    throw new Error("Startup not found");
  }

  // owner check
  if (startup.founder.toString() !== req.user.id) {
    res.status(403);
    throw new Error("You are not allowed to delete this startup");
  }

  await Startup.findByIdAndDelete(req.params.id);

  res.status(200).json({
    message: "Startup deleted successfully 🗑️"
  });
});

module.exports = {
  createStartup,
  getStartups,
  getStartupById,
  getMyStartups,
  updateStartup,
  deleteStartup
};