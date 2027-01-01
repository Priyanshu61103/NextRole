import express from "express";
import { jobUpload } from "../config/multerConfig.js";
import { fetchJobDataController, postJobContoller } from "../controllers/jobController.js";
import { jwtVerificationMiddleware } from "../middleware/jwtVerificationMiddleware.js";

const jobRouter = express.Router();

jobRouter.post("/api/add-job-posting",jwtVerificationMiddleware,jobUpload.single("imageFile"),postJobContoller);
jobRouter.post("/api/fetch-job-data",fetchJobDataController);
export default jobRouter;