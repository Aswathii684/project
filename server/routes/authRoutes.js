import express from "express";

import {
    register,
    login,
    logout,
    getProfile,
    updateProfile
} from "../controllers/authController.js";


import isAuthenticated from "../middleware/isAuthenticated.js";


const router = express.Router();



router.post(
    "/register",
    register
);



router.post(
    "/login",
    login
);



router.post(
    "/logout",
    logout
);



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