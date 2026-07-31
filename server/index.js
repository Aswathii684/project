import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";


// Routes
import authRoutes from "./routes/authRoutes.js";
import jobRoutes from "./routes/jobRoutes.js";
import applicationRoutes from "./routes/applicationRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import companyRoutes from "./routes/companyRoutes.js";
import userRoutes from "./routes/userRoutes.js";



dotenv.config();



const app = express();



// Middleware

app.use(
    cors({
        origin:"http://localhost:5173",
        credentials:true
    })
);


app.use(express.json());


app.use(cookieParser());




// API Routes


app.use(
    "/api/auth",
    authRoutes
);


app.use(
    "/api/jobs",
    jobRoutes
);


app.use(
    "/api/applications",
    applicationRoutes
);


app.use(
    "/api/dashboard",
    dashboardRoutes
);


app.use(
    "/api/companies",
    companyRoutes
);


app.use(
    "/api/users",
    userRoutes
);





// Test Route

app.get("/",(req,res)=>{

    res.send(
        "Job Portal Backend Running"
    );

});






const PORT = process.env.PORT || 5001;



mongoose
.connect(process.env.MONGODB_URI)

.then(()=>{


    console.log(
        "MongoDB Connected"
    );



    app.listen(PORT,()=>{


        console.log(
            `Server running on port ${PORT}`
        );


    });


})

.catch((error)=>{


    console.log(
        "MongoDB Error:",
        error
    );


});