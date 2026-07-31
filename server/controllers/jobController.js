import Job from "../models/Job.js";
import Company from "../models/Company.js";


// ==================================
// Create Job
// ==================================

export const createJob = async (req, res) => {

  try {

    const {
      title,
      description,
      requirements,
      salary,
      experienceLevel,
      location,
      jobType,
      position,
      company,
      applicationDeadline
    } = req.body;



    // Check company exists

    const companyExists =
      await Company.findById(company);



    if (!companyExists) {

      return res.status(404).json({

        success:false,

        message:"Company not found"

      });

    }



    // Create Job

    const job = await Job.create({

      title,

      description,

      requirements,

      salary,

      experienceLevel,

      location,

      jobType,

      position,

      company,

      createdBy:req.user._id,

      applicationDeadline,

      status:"Open"

    });



    res.status(201).json({

      success:true,

      message:"Job created successfully",

      job

    });



  } catch(error) {

    console.log(error);


    res.status(500).json({

      success:false,

      message:"Server Error"

    });

  }

};





// ==================================
// Get All Jobs (Student)
// ==================================

export const getJobs = async(req,res)=>{

  try {


    const jobs = await Job.find()

    .populate(
      "company"
    )

    .populate(
      "createdBy",
      "fullName email"
    )

    .sort({
      createdAt:-1
    });



    res.status(200).json({

      success:true,

      jobs

    });



  } catch(error) {


    console.log(error);



    res.status(500).json({

      success:false,

      message:"Server Error"

    });


  }

};





// ==================================
// Get Recruiter Posted Jobs
// ==================================

export const getMyJobs = async(req,res)=>{

  try {


    const jobs = await Job.find({

      createdBy:req.user._id

    })

    .populate(
      "company"
    )

    .sort({

      createdAt:-1

    });



    res.status(200).json({

      success:true,

      jobs

    });



  } catch(error) {


    console.log(error);



    res.status(500).json({

      success:false,

      message:"Server Error"

    });


  }

};






// ==================================
// Get Single Job
// ==================================

export const getJobById = async(req,res)=>{

  try {


    const job = await Job.findById(
      req.params.id
    )

    .populate("company")

    .populate(
      "createdBy",
      "fullName email"
    );



    if(!job){

      return res.status(404).json({

        success:false,

        message:"Job not found"

      });

    }



    res.status(200).json({

      success:true,

      job

    });



  } catch(error){


    console.log(error);


    res.status(500).json({

      success:false,

      message:"Server Error"

    });


  }

};






// ==================================
// Update Job
// ==================================

export const updateJob = async(req,res)=>{

  try {


    const job = await Job.findById(
      req.params.id
    );



    if(!job){

      return res.status(404).json({

        success:false,

        message:"Job not found"

      });

    }



    if(
      job.createdBy.toString() !==
      req.user._id.toString()
    ){

      return res.status(403).json({

        success:false,

        message:"Unauthorized"

      });

    }



    const updatedJob =
      await Job.findByIdAndUpdate(

        req.params.id,

        req.body,

        {
          new:true,
          runValidators:true
        }

      );



    res.status(200).json({

      success:true,

      message:"Job updated successfully",

      job:updatedJob

    });



  } catch(error){


    console.log(error);


    res.status(500).json({

      success:false,

      message:"Server Error"

    });


  }

};






// ==================================
// Delete Job
// ==================================

export const deleteJob = async(req,res)=>{

  try {


    const job =
      await Job.findById(
        req.params.id
      );



    if(!job){

      return res.status(404).json({

        success:false,

        message:"Job not found"

      });

    }



    if(
      job.createdBy.toString()
      !==
      req.user._id.toString()
    ){

      return res.status(403).json({

        success:false,

        message:"Unauthorized"

      });

    }



    await job.deleteOne();



    res.status(200).json({

      success:true,

      message:"Job deleted successfully"

    });



  } catch(error){


    console.log(error);



    res.status(500).json({

      success:false,

      message:"Server Error"

    });


  }

};