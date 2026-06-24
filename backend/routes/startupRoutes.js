const express = require("express");
const { check } = require("express-validator");
const validateRequest = require("../middleware/validationMiddleware");

const router = express.Router();


const authMiddleware = require("../middleware/authMiddleware");


const {

createStartup,

getStartups,

getStartupById,

getMyStartups,

updateStartup,

deleteStartup

} = require("../controllers/startupController");




// CREATE STARTUP

router.post(

"/",

authMiddleware,

[
  check("name", "Name is required").not().isEmpty(),
  check("category", "Category is required").not().isEmpty(),
  check("description", "Description is required").not().isEmpty(),
  check("skills", "Skills are required and should be an array").isArray()
],

validateRequest,

createStartup

);




// GET ALL STARTUPS

router.get(

"/",

getStartups

);




// GET MY STARTUPS (Founder)

router.get(

"/my",

authMiddleware,

getMyStartups

);




// GET SINGLE STARTUP

router.get(

"/:id",

getStartupById

);




// UPDATE STARTUP

router.put(

"/:id",

authMiddleware,

[
  check("name", "Name is required").optional().not().isEmpty(),
  check("category", "Category is required").optional().not().isEmpty(),
  check("description", "Description is required").optional().not().isEmpty(),
  check("skills", "Skills should be an array").optional().isArray()
],

validateRequest,

updateStartup

);




// DELETE STARTUP

router.delete(

"/:id",

authMiddleware,

deleteStartup

);



module.exports = router;