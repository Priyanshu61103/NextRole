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
import { socketAuth } from "./src/sockets/socketAuth.js";
import { initInterviewSocket } from "./src/sockets/interviewSockets.js";
import { Server } from "socket.io";

const app = express();
const PORT = process.env.PORT;
const httpServer = http.createServer(app);
// browser talks to render over https and render tells to server but without trust proxy , express thinks connection to be insecure https and do not send cookie
// so set trust proxy 1 that tells it is secure https
app.set("trust proxy", 1);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(
  cors({
    credentials: true,
    origin: process.env.FRONTEND_URL,
  }),
);

const io = new Server(httpServer,{
  cors:{
      credentials:true,
      origin:process.env.FRONTEND_URL,
  },
  transports: ["polling", "websocket"],
});

await dbConnection();
app.use(authRouter);
app.use(jobRouter);
app.use(internshipRouter);
app.use(profileRouter);
app.use(resumeAnalysisRouter);
app.use(interviewRoute);
app.use(applyRouter);
socketAuth(io);
initInterviewSocket(io);
httpServer.listen(PORT,()=>{
   console.log(`Server is running on ${PORT}`);
});
