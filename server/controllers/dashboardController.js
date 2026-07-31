import Job from "../models/Job.js";
import Application from "../models/Application.js";


// ================= Recruiter Dashboard =================

export const getRecruiterDashboard = async (req, res) => {

    try {

        const recruiterId = req.user._id;


        // Total jobs created by recruiter

        const totalJobs = await Job.countDocuments({
            createdBy: recruiterId
        });



        // Get recruiter jobs

        const jobs = await Job.find({
            createdBy: recruiterId
        }).select("_id title company createdAt")
        .sort({createdAt:-1});



        const jobIds = jobs.map(job => job._id);



        // Total applications

        const totalApplicants = await Application.countDocuments({

            job:{
                $in:jobIds
            }

        });



        // Accepted applications

        const accepted = await Application.countDocuments({

            job:{
                $in:jobIds
            },

            status:"Accepted"

        });




        // Rejected applications

        const rejected = await Application.countDocuments({

            job:{
                $in:jobIds
            },

            status:"Rejected"

        });




        // Pending applications

        const pending = await Application.countDocuments({

            job:{
                $in:jobIds
            },

            status:"Pending"

        });




        res.status(200).json({

            success:true,

            dashboard:{

                totalJobs,

                totalApplicants,

                accepted,

                rejected,

                pending,

                recentJobs:jobs.slice(0,5)

            }

        });



    }
    catch(error){

        console.log(error);


        res.status(500).json({

            success:false,

            message:"Server Error"

        });

    }

};