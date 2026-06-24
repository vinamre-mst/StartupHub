const express = require("express");
const { check } = require("express-validator");
const validateRequest = require("../middleware/validationMiddleware");

const router = express.Router();



const {

createApplication,

getMyApplications,

getStartupApplications,

updateApplicationStatus

}

=

require("../controllers/applicationController");



const authMiddleware = require("../middleware/authMiddleware");







// Applicant: Apply to startup

router.post(

"/",

authMiddleware,

[
  check("startupId", "Startup ID is required").not().isEmpty(),
  check("message", "Message is required").optional().isString()
],

validateRequest,

createApplication

);









// Applicant: My applications

router.get(

"/my",

authMiddleware,

getMyApplications

);









// Founder: Get applications for startup

router.get(

"/startup/:startupId",

authMiddleware,

getStartupApplications

);









// Founder: Accept / Reject application

router.patch(

"/:id/status",

authMiddleware,

[
  check("status", "Status is required and must be valid").isIn(["pending", "accepted", "rejected"])
],

validateRequest,

updateApplicationStatus

);









module.exports = router;