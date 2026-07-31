import mongoose from "mongoose";


const applicationSchema = new mongoose.Schema(
{
    applicant:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },


    job:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Job",
        required:true
    },


    company:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Company"
    },


    recruiter:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },


    coverLetter:{
        type:String,
        default:""
    },


    status:{
        type:String,
        enum:[
            "pending",
            "accepted",
            "rejected"
        ],
        default:"pending"
    }

},
{
    timestamps:true
});


export default mongoose.model(
    "Application",
    applicationSchema
);