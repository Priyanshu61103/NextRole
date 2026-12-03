import "dotenv/config";
import express from "express";
import dbConnection from "./src/config/dbConfig.js";
import cors from "cors";
import authRouter from "./src/routes/authRoute.js";
import jobRouter from "./src/routes/jobRoute.js";
import internshipRouter from "./src/routes/internshipRoute.js";
import cookieParser from "cookie-parser";
import profileRouter from "./src/routes/profileRoute.js";
import resumeAnalysisRouter from "./src/routes/resumeAnalysisRoute.js";
import interviewRoute from "./src/routes/interviewRoute.js";
import applyRouter from "./src/routes/applyRoute.js";
import http from "http";
import { Server } from "socket.io";
import { initInterviewSockets } from "./src/sockets/interviewSockets.js";

const app = express();
const PORT = process.env.PORT;
const httpServer = http.createServer(app);
const io = new Server(httpServer, {
  cors: {
    credentials: true,
    origin: "http://localhost:5173",
  },
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(
  cors({
    credentials: true,
    origin: "http://localhost:5173",
  }),
);

await dbConnection();
app.use(authRouter);
app.use(jobRouter);
app.use(internshipRouter);
app.use(profileRouter);
app.use(resumeAnalysisRouter);
app.use(interviewRoute);
app.use(applyRouter);

initInterviewSockets(io);

httpServer.listen(PORT, () => {
  console.log("Server is running on Port", PORT);
});
