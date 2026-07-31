import express from "express";


import {

createCompany,
getCompanies,
getMyCompanies,
deleteCompany

} from "../controllers/companyController.js";


import { protect } from "../middleware/isAuthenticated.js";



const router = express.Router();




// Get all companies

router.get(
"/",
getCompanies
);




// Recruiter companies

router.get(

"/my-companies",

protect,

getMyCompanies

);




// Create company

router.post(

"/",

protect,

createCompany

);




// Delete company

router.delete(

"/:id",

protect,

deleteCompany

);



export default router;