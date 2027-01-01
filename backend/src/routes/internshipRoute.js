import express from "express";
import { internshipUpload } from "../config/multerConfig.js";
import { postInternshipContoller } from "../controllers/internshipController.js";
import { fetchIntenshipDataController } from "../controllers/internshipController.js";
import { jwtVerificationMiddleware } from "../middleware/jwtVerificationMiddleware.js";

const internshipRouter = express.Router();

internshipRouter.post("/api/add-internship-posting",jwtVerificationMiddleware,internshipUpload.single("imageFile"),postInternshipContoller);
internshipRouter.post("/api/fetch-internship-data",fetchIntenshipDataController);
export default internshipRouter;