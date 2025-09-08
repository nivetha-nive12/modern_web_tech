import express from "express";
import { loginTeacher, registerTeacher, registerStudent } from "../controllers/authController.js";

const router = express.Router();

router.post("/teacher/login", loginTeacher);
router.post("/teacher/register", registerTeacher); // optional
router.post("/student/register", registerStudent);

export default router;
