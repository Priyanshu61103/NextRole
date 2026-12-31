import express from "express";
import { fetchInterviewDataController , fetchInterviewScoreController, interviewController } from "../controllers/interviewController.js";
import { jwtVerificationMiddleware } from "../middleware/jwtVerificationMiddleware.js";
import { aiInterviewResumeUpload } from "../config/multerConfig.js";

const interviewRoute = express.Router();

interviewRoute.post("/ai-interview-data",aiInterviewResumeUpload.single("resume"),jwtVerificationMiddleware,interviewController);
interviewRoute.get("/fetch-interview-data/:user",jwtVerificationMiddleware,fetchInterviewDataController);
interviewRoute.get("/fetch-interview-score/:sessionId",jwtVerificationMiddleware,fetchInterviewScoreController);
export default interviewRoute;