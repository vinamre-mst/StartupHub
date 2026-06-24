const express = require("express");
const { check } = require("express-validator");
const validateRequest = require("../middleware/validationMiddleware");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const {
  getCurrentProfile,
  createOrUpdateProfile,
} = require("../controllers/profileController");

router.get("/me", authMiddleware, getCurrentProfile);
router.post(
  "/",
  authMiddleware,
  [
    check("name", "Name is required").not().isEmpty(),
    check("skills", "Skills should be an array").optional().isArray()
  ],
  validateRequest,
  createOrUpdateProfile
);

module.exports = router;