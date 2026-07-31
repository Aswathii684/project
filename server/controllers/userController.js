import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";


// ================= REGISTER =================

export const register = async (req, res) => {

  try {

    const {
      fullName,
      email,
      password,
      phone,
      role
    } = req.body;


    // Validation
    if (!fullName || !email || !password || !role) {

      return res.status(400).json({

        success: false,
        message: "Please fill all required fields"

      });

    }


    // Check existing user

    const existingUser = await User.findOne({
      email
    });


    if (existingUser) {

      return res.status(400).json({

        success:false,
        message:"Email already exists"

      });

    }



    // Create user

    const user = await User.create({

      fullName,
      email,
      password,
      phone,
      role

    });



    generateToken(
      user,
      res,
      "Registration successful",
      201
    );


  }
  catch(error){

    console.log(error);

    res.status(500).json({

      success:false,
      message:"Server Error"

    });

  }

};







// ================= LOGIN =================


export const login = async (req,res)=>{

  try {


    const {
      email,
      password,
      role
    } = req.body;



    if(!email || !password || !role){

      return res.status(400).json({

        success:false,
        message:"Please enter all fields"

      });

    }




    // Find user

    const user = await User
      .findOne({email})
      .select("+password");




    if(!user){

      return res.status(401).json({

        success:false,
        message:"Invalid email or password"

      });

    }





    // Compare password

    const isMatch =
      await user.comparePassword(password);



    if(!isMatch){

      return res.status(401).json({

        success:false,
        message:"Invalid email or password"

      });

    }





    // Check role

    if(user.role !== role){

      return res.status(401).json({

        success:false,
        message:"Incorrect role selected"

      });

    }





    generateToken(

      user,
      res,
      "Login successful"

    );


  }
  catch(error){

    console.log(error);


    res.status(500).json({

      success:false,
      message:"Server Error"

    });

  }


};









// ================= LOGOUT =================


export const logout = async(req,res)=>{


  try{


    res.cookie(

      "token",

      "",

      {

        httpOnly:true,

        expires:new Date(0)

      }

    );



    res.status(200).json({

      success:true,

      message:"Logout successful"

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









// ================= GET PROFILE =================


export const getProfile = async(req,res)=>{


  try{


    const user = await User.findById(
      req.user._id
    );


    res.status(200).json({

      success:true,

      user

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









// ================= UPDATE PROFILE =================


export const updateProfile = async(req,res)=>{


  try{


    const {
      fullName,
      phone,
      profile
    } = req.body;




    const user = await User.findByIdAndUpdate(

      req.user._id,

      {

        fullName,

        phone,

        profile

      },

      {

        new:true,

        runValidators:true

      }

    );




    res.status(200).json({

      success:true,

      message:"Profile updated successfully",

      user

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