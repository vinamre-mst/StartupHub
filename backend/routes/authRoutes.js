const express = require("express");
const { check } = require("express-validator");
const validateRequest = require("../middleware/validationMiddleware");

const router = express.Router();
const rateLimit = require("express-rate-limit");

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5, // Limit each IP to 5 requests per windowMs
    message: { message: "Too many login attempts, please try again after 15 minutes" }
});


const {
    register,
    login
} = require("../controllers/authController");



router.post(
  "/register",
  [
    check("name", "Name is required").not().isEmpty(),
    check("email", "Please include a valid email").isEmail(),
    check("password", "Please enter a password with 6 or more characters").isLength({ min: 6 }),
    check("role", "Role is required").not().isEmpty()
  ],
  validateRequest,
  register
);

router.post(
  "/login",
  loginLimiter,
  [
    check("email", "Please include a valid email").isEmail(),
    check("password", "Password is required").exists()
  ],
  validateRequest,
  login
);



module.exports = router;