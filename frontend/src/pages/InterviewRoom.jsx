import { Mic, MicOff } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { interviewSocket } from "../sockets/interviewSocket";
import { toast } from "react-toastify";

const InterviewRoom = () => {
  const profileData = useSelector((state) => state.profileData.value);
  const [aiSpeaking, setAiSpeaking] = useState(false);
  const [aiText, setAiText] = useState("");
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef(null);
  const transcriptRef = useRef("");
  const [userText, setUserText] = useState("");
  const { sessionId } = useParams();
  const [isCompleted, setIsCompleted] = useState(false);
  const navigate = useNavigate();
  const redirectTimerRef = useRef();
  console.log(sessionId);

  useEffect(() => {
    if (!sessionId) return;

    const onConnect = () => {
      console.log("joining interview");
      interviewSocket.emit("join-interview", { sessionId });
    };

    const onSessionStart = () => {
      console.log("starting session");
      setAiSpeaking(true);
      setAiText("");
    };

    const onToken = ({ token }) => {
      console.log("Token: ", token);
      setAiText((prev) => prev + token);
    };

    const onSessionEnd = ({ reply, status }) => {
      setAiSpeaking(false);
      console.log("session end");
      if (reply) {
        console.log(reply);
        setAiText(reply);
        speakText(cleanForSpeech(reply));
      }
      if (status == "completed") {
        setIsCompleted(true);
        redirectTimerRef.current = setTimeout(() => {
          navigate("/score-interview", { state: sessionId });
        }, 5000);
      }
    };

    interviewSocket.on("connect", onConnect);
    interviewSocket.on("ai-session-start", onSessionStart);
    interviewSocket.on("ai-token", onToken);
    interviewSocket.on("ai-session-end", onSessionEnd);

    if (interviewSocket.connected) {
      console.log("Already Connected ...");
      onConnect();
    } else {
      console.log("connecting ...");
      interviewSocket.connect();
    }

    return () => {
      clearTimeout(redirectTimerRef.current);
      interviewSocket.off("connect", onConnect);
      interviewSocket.off("ai-session-start", onSessionStart);
      interviewSocket.off("ai-token", onToken);
      interviewSocket.off("ai-session-end", onSessionEnd);
      interviewSocket.disconnect();
    };
  }, [sessionId]);

  const cleanForSpeech = (text) => text.replace(/[*_#`]/g, "").trim();

  const speakText = (text) => {
    if (!text || !("speechSynthesis" in window)) {
      console.log("TTS skipped: no text or unsupported browser");
      return;
    }
    console.log("Attempting to speak:", text);
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(utterance);
  };

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
      const finalAnswer = transcriptRef.current.trim();
      if (finalAnswer)
        interviewSocket.emit("user-answer", { sessionId, answer: finalAnswer });
      return;
    }

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast.error(
        "Speech Recognition is not supported in this browser. Please use Chrome or Edge.",
      );
      return;
    }
    setIsListening(true);
    transcriptRef.current = "";
    setUserText("");
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.continuous = true; // user pause bhi kare to bhi still record
    recognition.interimResults = true; // user jo jo bolta jaye send karte jao on backend

    recognition.onresult = (event) => {
      let fullTranscript = "";
      for (let i = 0; i < event.results.length; i++) {
        fullTranscript += event.results[i][0].transcript + " ";
      }
      transcriptRef.current = fullTranscript.trim();
      setUserText(transcriptRef.current);
    };

    recognition.onerror = (event) => {
      console.log("Speech recognition error:", event.error);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
    setIsListening(true);
  };

  return (
    <div
      className="min-h-screen w-full overflow-x-hidden flex flex-col justify-between pb-8 lg:pb-0 lg:block lg:h-screen lg:w-screen text-white"
      style={{ backgroundColor: "rgb(25,25,25)" }}
    >
      <div className="flex justify-between items-center px-3 py-2 lg:p-0 lg:items-start gap-2">
        <img
          src="../public/logo_darkmode.png"
          alt=""
          className="h-16 sm:h-24 lg:h-40 relative lg:bottom-5 shrink-0"
        />
        <button
          onClick={() => {
            navigate("/ai-interview");
          }}
          className="min-h-[44px] lg:min-h-0 lg:h-10 flex justify-center lg:mt-10 lg:mr-5 items-center bg-blue-600 rounded-xl text-white font-semibold px-3 py-2 lg:p-4 text-sm sm:text-base whitespace-nowrap shrink-0"
        >
          Exit Interview
        </button>
      </div>
      <div className="flex flex-col lg:flex-row justify-around items-center gap-6 lg:gap-0 px-4 sm:px-6 lg:px-0 my-6 lg:my-0 lg:relative lg:bottom-10">
        <div className="min-h-64 h-auto lg:h-80 w-full max-w-120 lg:w-120 border-4 border-blue-600 rounded-2xl flex flex-col lg:flex-row justify-center items-center gap-4 lg:gap-0 p-4 lg:p-0">
          <img
            src={profileData && profileData.payload && profileData.payload.profilePhoto}
            alt="/"
            className="rounded-full h-24 w-24 sm:h-28 sm:w-28 lg:h-30 lg:w-30 border-4 border-blue-600 p-2 shrink-0 object-cover"
          />
          {isListening && (
            <p className="text-sm sm:text-md text-black px-2 py-1 font-semibold bg-gray-100 opacity-30 break-words max-w-full max-h-36 overflow-y-auto lg:max-h-none lg:overflow-visible">
              {userText}
            </p>
          )}
        </div>
        <div className="min-h-64 h-auto lg:h-80 w-full max-w-120 lg:w-120 border-4 border-blue-600 rounded-2xl flex justify-center items-center p-4 lg:p-0">
          <div className="flex flex-col gap-4 justify-center items-center max-w-full">
            <img
              src="../public/ai-interviewer-image.png"
              alt="/"
              className={`rounded-full h-24 w-24 sm:h-28 sm:w-28 lg:h-30 lg:w-30 border-4 p-2 shrink-0 object-cover ${aiSpeaking ? "border-emerald-600" : "border-blue-600"}`}
            />
            <p className="text-sm sm:text-md text-black px-2 py-1 font-semibold bg-gray-100 opacity-30 break-words max-w-full max-h-36 overflow-y-auto lg:max-h-none lg:overflow-visible text-center">
              {aiText}
            </p>
          </div>
        </div>
      </div>
      <div className="flex justify-center px-4 lg:px-0">
        {!isCompleted && (
          <button
            onClick={toggleListening}
            disabled={aiSpeaking}
            className={`${
              isListening ? "bg-blue-600" : "bg-red-600"
            } disabled:opacity-40 rounded-full p-5 min-h-[60px] min-w-[60px] flex justify-center items-center cursor-pointer`}
          >
            {isListening ? <Mic /> : <MicOff />}
          </button>
        )}

        {isCompleted && (
          <button
            onClick={() => {
              clearTimeout(redirectTimerRef.current);
              navigate("/score-interview", { state: { sessionId } });
            }}
            className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-3 min-h-[48px] rounded-xl cursor-pointer w-full max-w-xs sm:w-auto"
          >
            View Score Now
          </button>
        )}
      </div>
    </div>
  );
};

export default InterviewRoom;
