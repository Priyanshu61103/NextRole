import interviewModel from "../models/interviewModel.js";
import { evaluateInterview, streamingInterviewMessages } from "../services/interviewService.js";

export function initInterviewSocket(io) {
  io.on("connection", (socket) => {
    socket.on("join-interview", async ({ sessionId }) => {
      console.log("Joining Interview on Backend");
      try {
        if (!sessionId) {
          return socket.emit("interview-error", "session id is required");
        }

        const result = await interviewModel.findById(sessionId);

        if (!result) {
          return socket.emit("interview-error", "Session is invalid");
        }

        if (result.user.toString() != socket.userName.toString()) {
          return socket.emit("interview-error", "Session is invalid");
        }

        const roomId = sessionId.toString();
        socket.join(roomId);

        const checkGreeting = result.messagesArray.some(
          (msg) => msg.role == "assistant",
        );

        if (!checkGreeting && result.status !== "completed") {
          io.to(roomId).emit("ai-session-start", { sessionId: roomId });

          const messages = result.messagesArray || [];
          const greetingPrompt = {
            role: "user",
            content:
              "Greet me briefly and ask your first interview question to start the session.",
          };

          const greetingReply = await streamingInterviewMessages(
            [...messages, greetingPrompt],
            (token) => {
              io.to(roomId).emit("ai-token", { sessionId: roomId, token });
            },
          );

          result.messagesArray.push({
            role: "assistant",
            content: greetingReply,
          });
          await result.save();

          io.to(roomId).emit("ai-session-end", {
            sessionId: roomId,
            reply: greetingReply,
          });
        }

        return socket.emit("interview-start", {
          status: "in-progress",
          turnCount: result.messagesArray.filter(
            (data) => data.role != "system",
          ).length,
        });
      } catch (error) {
        console.log("Socket Error", error);
        return socket.emit("interview-error", "Session is invalid");
      }
    });

    socket.on("user-answer", async ({ sessionId, answer }) => {
      try {
        const maxQuestions = 6;
        const cleanAnswer = answer.trim() || "";
        if (!sessionId || cleanAnswer == "") {
          return socket.emit(
            "interview-error",
            "Session ID and answer is required",
          );
        }

        const result = await interviewModel.findById(sessionId);

        if (!result) {
          return socket.emit("interview-error", "Session ID is invalid");
        }

        if (result.user.toString() != socket.userName.toString()) {
          return socket.emit("interview-error", "Session ID is invalid");
        }

        if (result.status == "completed") {
          return socket.emit(
            "interview-error",
            "Interview is already completed",
          );
        }

        const assistantQuestions = result.messagesArray.filter(
          (data) => data.role == "assistant",
        ).length;

        const roomId = sessionId.toString();
        socket.join(roomId);

        result.messagesArray.push({ role: "user", content: cleanAnswer , status:"in-progress"});
        await result.save();

        if (assistantQuestions >= maxQuestions) {
          io.to(roomId).emit("ai-session-start", { sessionId: roomId });
          const messages = result.messagesArray || [];
          const endingPrompt = {
            role: "user",
            content:
              "We have reached the end of our interview questions. Give ONLY a warm, natural 1-2 sentence spoken closing thanking the candidate and letting them know their detailed feedback and score are ready in their Interview History. Do NOT include any summary, bullet points, or markdown formatting.",
          };
          const endingReply = await streamingInterviewMessages(
            [...messages, endingPrompt],
            (token) => {
              io.to(roomId).emit("ai-token", { sessionId: roomId, token });
            },
          );

          result.messagesArray.push({
            role: "assistant",
            content: endingReply,
          });

          result.status = "completed";
          await result.save();

          const scoreEvaluation = await evaluateInterview(messages,result.positionTitle,result.targetCompany);
          result.feedback = scoreEvaluation;
           await result.save(); 
          return io.to(roomId).emit("ai-session-end", {
            status: "completed",
            turnCount: result.messagesArray.filter(
              (data) => data.role != "system",
            ).length,
            reply: endingReply,
          });
        }

        io.to(roomId).emit("ai-session-start", { sessionId: roomId });

        let fullReply = await streamingInterviewMessages(
          result.messagesArray,
          (token) => {
            io.to(roomId).emit("ai-token", { sessionId: roomId, token });
          },
        );

        result.messagesArray.push({ role: "assistant", content: fullReply });
        await result.save();

        return io.to(roomId).emit("ai-session-end", {
          status: "in-progress",
          turnCount: result.messagesArray.filter(
            (data) => data.role != "system",
          ).length,
          reply: fullReply,
        });
      } catch (error) {
        console.log(error);
        return socket.emit("interview-error", "Socket Error");
      }
    });
  });
}
