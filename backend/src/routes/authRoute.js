import express from "express";
import { loginVerificationController, otpVerificationController, saveProfileController, signUpVerificationController } from "../controllers/authController.js";
import { resumeUpload } from "../config/multerConfig.js";
import { profileExistenceCheckingMiddleware } from "../middleware/profileExistenceCheckingMiddleware.js";

const authRouter = express.Router();

authRouter.post("/api/signup-verification",profileExistenceCheckingMiddleware,signUpVerificationController);
authRouter.post("/api/otp-verification",otpVerificationController);
authRouter.post("/api/save-profile-details",resumeUpload.single("resumeFile"),saveProfileController);
authRouter.post("/api/login-verification",loginVerificationController);
export default authRouter;