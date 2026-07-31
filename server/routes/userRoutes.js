import express from "express";

import {
    getProfile,
    updateProfile
} from "../controllers/authController.js";


import isAuthenticated from "../middleware/isAuthenticated.js";


const router = express.Router();



router.get(
    "/profile",
    isAuthenticated,
    getProfile
);



router.put(
    "/profile",
    isAuthenticated,
    updateProfile
);



export default router;