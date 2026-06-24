const Profile = require("../models/profile");
const asyncHandler = require("express-async-handler");

const getCurrentProfile = asyncHandler(async (req, res) => {
  const profile = await Profile.findOne({ user: req.user.id });
  if (!profile) {
    res.status(404);
    throw new Error("Profile not found");
  }
  res.json({ profile });
});

const createOrUpdateProfile = asyncHandler(async (req, res) => {
  const profileFields = {
    user: req.user.id,
    name: req.body.name,
    bio: req.body.bio || "",
    skills: req.body.skills || [],
    experience: req.body.experience || "",
    github: req.body.github || "",
    linkedin: req.body.linkedin || "",
    portfolio: req.body.portfolio || "",
  };

  let profile = await Profile.findOne({ user: req.user.id });
  if (profile) {
    profile = await Profile.findOneAndUpdate(
      { user: req.user.id },
      { $set: profileFields },
      { new: true, runValidators: true }
    );
  } else {
    profile = await Profile.create(profileFields);
  }

  res.json({ profile });
});

module.exports = { getCurrentProfile, createOrUpdateProfile };