
import express from "express";
import helmet from "helmet";
import cors from "cors";
import errorHandler from "./middleware/errorHandler.js";
import studentRouter from "./route/studentRouter.js";
import cookieParser from "cookie-parser";
import aiRouter from "./route/aiRouter.js";

const app = express();

// Normalize frontend URL (remove trailing slash)
const clientUrl = process.env.CLIENT_URL
    ?.trim()
    .replace(/\/+$/, "");

const allowedOrigins = [
    clientUrl,
    "http://localhost:5173",
    "http://localhost:3000"
].filter(Boolean);

// CORS configuration
const corsOptions = {
    origin: (origin, callback) => {
        // Allow requests without an origin (Postman, server-to-server)
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            console.error("Blocked by CORS:", origin);
            callback(new Error("Not allowed by CORS"));
        }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
};

// Middleware
app.use(helmet());
app.use(cors(corsOptions));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// API Routes
app.use("/api/ai", aiRouter);
app.use("/api/students", studentRouter);

// Test route
app.get("/api/student", (req, res) => {
    res.json({
        message: "student api routes"
    });
});

// Health check
app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Backend is running"
    });
});

// Global error handler
app.use(errorHandler);

export default app;
