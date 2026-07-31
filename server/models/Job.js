import mongoose from "mongoose";


const jobSchema = new mongoose.Schema(

{

title:{
    type:String,
    required:true
},


description:{
    type:String,
    required:true
},


requirements:[String],


salary:{
    type:Number
},


experienceLevel:{
    type:Number
},


location:{
    type:String,
    required:true
},


jobType:{
    type:String,
    default:"Full-time"
},


position:{
    type:Number,
    default:0
},


company:{

    type:mongoose.Schema.Types.ObjectId,

    ref:"Company"

},



createdBy:{

    type:mongoose.Schema.Types.ObjectId,

    ref:"User",

    required:true

},



applicationDeadline:{
    type:Date
},



status:{
    type:String,
    default:"Open"
}


},

{
timestamps:true
}


);



export default mongoose.models.Job ||
mongoose.model("Job",jobSchema);