import express from "express";

import {
createJob,
getJobs,
getMyJobs,
deleteJob
} from "../controllers/jobController.js";


import {protect} from "../middleware/isAuthenticated.js";


const router = express.Router();


// Student - view jobs
router.get(
"/",
getJobs
);



// Recruiter create job
router.post(
"/create",
protect,
createJob
);



// Recruiter jobs
router.get(
"/my-jobs",
protect,
getMyJobs
);



// Delete
router.delete(
"/:id",
protect,
deleteJob
);



export default router;