
import express from "express";

import {
    getStudents,
    addStudent,
    getStudent,
    updateStudent,
    deleteStudent,
    registerStudent,
    loginStudent,
    getProfile
} from "../controller/studentController.js";

import validateSchema from "../middleware/validateSchema.js";
import upload from "../middleware/upload.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";
const router = express.Router();
// Add student
// router.post("/", upload.single("file"), validateSchema, addStudent);
router.post("/",authMiddleware,roleMiddleware("admin"),addStudent)
// Get all students
// router.get("/", getStudents);
router.get("/",authMiddleware,roleMiddleware("admin","student"),getStudents);
// Register
router.post("/register", registerStudent);
// Login
router.post("/login", loginStudent);
// Get logged-in student profile
router.get("/profile", authMiddleware, getProfile);

// Upload file
router.post(
    "/upload",
    upload.single("file"),
    (req, res) => {
        if (!req.file) {
            return res.status(400).json({
                message: "No file uploaded"
            });
        }

        return res.status(200).json({
            message: "File uploaded successfully",
            filename: req.file.filename
        });
    }
);

// Get student by ID
// router.get("/:id", getStudent);

// Update student
router.put("/:id",authMiddleware,roleMiddleware("admin"),updateStudent);

// Delete student
router.delete("/:id",authMiddleware,roleMiddleware("admin"),deleteStudent);

export default router;
