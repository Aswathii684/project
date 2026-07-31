import mongoose from "mongoose";


const companySchema = new mongoose.Schema(
{
    name:{
        type:String,
        required:true
    },


    description:{
        type:String,
        required:true
    },


    website:{
        type:String
    },


    location:{
        type:String,
        required:true
    },


    logo:{
        type:String,
        default:""
    },


    // Recruiter who created company
    owner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    }

},
{
    timestamps:true
}
);


export default mongoose.model(
    "Company",
    companySchema
);