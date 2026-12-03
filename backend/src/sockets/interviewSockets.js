import cookie from "cookie";
import jwt from "jsonwebtoken";
import interviewModel from "../models/interviewModel";
import {
  evaluateInterview,
  streamingInterviewMessages,
} from "../services/interviewService";

export function initInterviewSockets(io) {
  const JWT_SECRET_KEY = process.env.JWT_SECRET_KEY;

  io.use(async (socket, next) => {
    try {
      const cookieHeader = socket.handshake.headers.cookie || "";
      const cookies = cookie.parse(cookieHeader);
      const { token } = cookies;
      if (!token) {
        return next(new Error("Token is missing"));
      }
      const user = await jwt.verify(token, JWT_SECRET_KEY, {
        expiresIn: "10d",
      });
      console.log("User is Authenticated");
      socket.user = user;
      next();
    } catch (error) {
      return next(new Error(error.message || "Authentication Error"));
    }
  });

  io.on("connection", (socket) => {
    socket.on("join-interview", async ({ sessionId }) => {
      try {
        const interview = await interviewModel.findById(sessionId);
        if (!interview) {
          return socket.emit("interview-error", {
            message: "Session does not exist",
            success: false,
          });
        }

        socket.join(sessionId);

        if (interview.messagesArray.length === 1) {
          interview.status = "in-progress";
          socket.emit("ai-stream-start");

          const firstQuestion = await streamingInterviewMessages(
            interview.messagesArray,
            (token) => {
              socket.emit("ai-token", { token });
            },
          );

          interview.messagesArray.push({
            role: "assistant",
            content: firstQuestion,
          });
          await interview.save();

          return socket.emit("ai-stream-end", { fullReply: firstQuestion });
        } else {
          const pastMessages = interview.messagesArray.filter(
            (msg) => msg.role !== "system",
          );
          return socket.emit("session-history", pastMessages);
        }
      } catch (error) {
        console.error("join-interview error:", error);
        return socket.emit("interview-error", {
          message: "Failed to join interview session",
          success: false,
        });
      }
    });

    socket.on("user-answer", async ({ sessionId, answer }) => {
      try {
        const result = await interviewModel.findById(sessionId);
        if (!result) {
          return socket.emit({ message: "Invalid session Id", success: false });
        }
        if (result.status == "completed") {
          return socket.emit({
            message: "Session is already complete",
            success: false,
          });
        }

        result.messagesArray.push({
          role: "user",
          content: answer,
        });

        await result.save();
        socket.emit("ai-stream-start");
        const result2 = await streamingInterviewMessages(
          result.messagesArray,
          (token) => {
            socket.emit("ai-token", { token });
          },
        );

        result.messagesArray.push({
          role: "assistant",
          content: result2,
        });

        await result.save();

        return socket.emit("ai-stream-end", result2);
      } catch (error) {
        return socket.emit("interview-error", {
          message: "Failed to join interview session",
          success: false,
        });
      }
    });

    socket.on("end-interview", async ({ sessionId }) => {
      try {
        const result = await interviewModel.findById(sessionId);
        if (!result) {
          return socket.emit({ message: "Invalid session Id", success: false });
        }
        if (result.status == "completed") {
          return socket.emit({
            message: "Session is already complete",
            success: false,
          });
        }

        const result2 = await evaluateInterview(
          result.messagesArray,
          result.positionTitle,
          result.targetCompany,
        );
        result.feedback.push(result2);
        result.status = "completed";
        await result.save();
        return socket.emit("interview-end",{"feedback":result2});
      } catch (error) {
        return socket.emit("interview-error", {
          message: "Failed to join interview session",
          success: false,
        });
      }
    });
  });
}
