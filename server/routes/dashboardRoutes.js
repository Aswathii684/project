import express from "express";
import { protect } from "../middleware/isAuthenticated.js";
import Job from "../models/Job.js";
import Application from "../models/Application.js";

const router = express.Router();


// Recruiter Dashboard
router.get("/recruiter", protect, async (req, res) => {

    try {

        const recruiterId = req.user._id;


        const jobs = await Job.find({
            createdBy: recruiterId
        });


        const jobIds = jobs.map(
            job => job._id
        );


        const applications = await Application.find({
            job: {
                $in: jobIds
            }
        });



        res.status(200).json({

            success: true,

            dashboard: {

                totalJobs: jobs.length,

                totalApplications: applications.length

            }

        });


    } catch(error) {

        console.log(error);


        res.status(500).json({

            success:false,

            message:"Server Error"

        });

    }

});


export default router;