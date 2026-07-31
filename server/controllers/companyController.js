import Company from "../models/Company.js";



// ===============================
// CREATE COMPANY
// ===============================

export const createCompany = async(req,res)=>{

    try{


        const {
            name,
            description,
            website,
            location,
            logo
        } = req.body;



        if(
            !name ||
            !description ||
            !location
        ){

            return res.status(400).json({

                success:false,

                message:"Please fill all required fields"

            });

        }



        const company = await Company.create({

            name,

            description,

            website,

            location,

            logo,

            owner:req.user._id

        });



        res.status(201).json({

            success:true,

            message:"Company created successfully",

            company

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





// ===============================
// GET ALL COMPANIES
// ===============================

export const getCompanies = async(req,res)=>{


    try{


        const companies =
        await Company.find();



        res.status(200).json({

            success:true,

            companies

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






// ===============================
// GET MY COMPANIES
// ===============================

export const getMyCompanies = async(req,res)=>{


    try{


        const companies =
        await Company.find({

            owner:req.user._id

        });



        console.log(
            "Recruiter:",
            req.user._id
        );


        console.log(
            "Companies:",
            companies
        );



        res.status(200).json({

            success:true,

            companies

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





// ===============================
// DELETE COMPANY
// ===============================

export const deleteCompany = async(req,res)=>{


    try{


        const company =
        await Company.findById(req.params.id);



        if(!company){

            return res.status(404).json({

                success:false,

                message:"Company not found"

            });

        }



        await company.deleteOne();



        res.status(200).json({

            success:true,

            message:"Company deleted"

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