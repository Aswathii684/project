import Application from "../models/Application.js";
import Job from "../models/Job.js";


// =================================
// Student Apply Job
// =================================

export const applyJob = async(req,res)=>{

try{


const {coverLetter}=req.body;


const job =
await Job.findById(req.params.jobId);



if(!job){

return res.status(404).json({

success:false,
message:"Job not found"

});

}




const existingApplication =
await Application.findOne({

applicant:req.user._id,

job:req.params.jobId

});



if(existingApplication){

return res.status(400).json({

success:false,

message:"Already applied for this job"

});

}





const application =
await Application.create({

applicant:req.user._id,

job:job._id,

company:job.company,

// important fix
recruiter:job.recruiter,

coverLetter,

status:"pending"

});




res.status(201).json({

success:true,

message:"Application submitted successfully",

application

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








// =================================
// Student View Applications
// =================================

export const getMyApplications =
async(req,res)=>{


try{


const applications =
await Application.find({

applicant:req.user._id

})
.populate("job")
.populate("company")
.sort({

createdAt:-1

});



res.status(200).json({

success:true,

applications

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









// =================================
// Recruiter View Applicants
// =================================

export const getJobApplicants =
async(req,res)=>{


try{


const applications =
await Application.find({

job:req.params.jobId

})
.populate(
"applicant",
"-password"
)
.populate("job")
.sort({

createdAt:-1

});



res.status(200).json({

success:true,

applications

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









// =================================
// Accept / Reject Application
// =================================

export const updateApplicationStatus =
async(req,res)=>{


try{


const {status}=req.body;



if(
![
"pending",
"accepted",
"rejected"
].includes(status)

){

return res.status(400).json({

success:false,

message:"Invalid status"

});

}




const application =
await Application.findById(
req.params.id
);



if(!application){

return res.status(404).json({

success:false,

message:"Application not found"

});

}



application.status=status;


await application.save();




res.status(200).json({

success:true,

message:"Application status updated",

application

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