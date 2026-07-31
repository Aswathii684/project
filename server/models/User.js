import mongoose from "mongoose";
import bcrypt from "bcryptjs";


const userSchema = new mongoose.Schema(
{
    fullName:{
        type:String,
        required:true
    },

    email:{
        type:String,
        required:true,
        unique:true
    },

    password:{
        type:String,
        required:true,
        select:false
    },

    phone:{
        type:String
    },


    role:{
        type:String,
        enum:[
            "student",
            "recruiter",
            "admin"
        ],
        default:"student"
    },


    profile:{
        bio:{
            type:String,
            default:""
        },

        skills:[
            {
                type:String
            }
        ],


        education:{
            type:String,
            default:""
        },


        experience:{
            type:String,
            default:""
        },


        resume:{
            type:String,
            default:""
        }

    }


},
{
    timestamps:true
}
);


// Password encrypt
userSchema.pre(
"save",
async function(next){

    if(!this.isModified("password")){
        return next();
    }


    this.password =
    await bcrypt.hash(
        this.password,
        10
    );


    next();

});



// Compare password

userSchema.methods.comparePassword =
async function(password){

    return await bcrypt.compare(
        password,
        this.password
    );

};


export default mongoose.model(
"User",
userSchema
);