import express from "express";

import {
  applyJob,
  getMyApplications,
  getJobApplicants,
  updateApplicationStatus
} from "../controllers/applicationController.js";


import {
  isAuthenticated,
  isRecruiter
} from "../middleware/authMiddleware.js";


const router = express.Router();



// Student apply job

router.post(
  "/apply/:jobId",
  isAuthenticated,
  applyJob
);



// Student view applications

router.get(
  "/my-applications",
  isAuthenticated,
  getMyApplications
);




// Recruiter view applicants

router.get(
  "/job/:jobId",
  isAuthenticated,
  isRecruiter,
  getJobApplicants
);




// Recruiter accept/reject

router.put(
  "/status/:id",
  isAuthenticated,
  isRecruiter,
  updateApplicationStatus
);



export default router;