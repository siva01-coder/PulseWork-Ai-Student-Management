import express from "express"
import helmet from "helmet"
import cors from "cors";
import errorHandler from "./middleware/errorHandler.js";
import studentRouter from "./route/studentRouter.js"
import cookieParser from "cookie-parser";
import aiRouter from "./route/aiRouter.js"
const app=express();
app.use(cors({
    origin: process.env.CLIENT_URL,credentials:true
}))
// read json data from request body
app.use(express.json());
app.use(helmet());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use("/api/ai",aiRouter);
app.use("/api/students",studentRouter);
// simple api route
app.get("/api/student",(req,res)=>{
    res.json({
        "message":"student api routes"
    })
})
app.get("/health",(req,res)=>{
    res.status(200).json({
        success: true,
        message: "Backend is running"
    });
});
app.use(errorHandler)
export default app

