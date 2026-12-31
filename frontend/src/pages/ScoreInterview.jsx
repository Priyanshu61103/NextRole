import { ArrowLeft, CheckCircle2, AlertCircle, Award } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Navbar from "../components/Navbar";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";
import { useSelector } from "react-redux";
import Host from "../components/Host";
import AIFeature from "../components/AIFeature";
import ProfileTab from "../components/ProfileTab";

const ScoreInterview = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const hostSwitch = useSelector((state) => state.hostSwitch.value);
  const profileTab = useSelector((state) => state.profileTab.value);
  const button = useSelector((state) => state.button.value);
  const sessionId = location.state?.sessionId || location.state;
  const [loading, setLoading] = useState(true);
  const [report, setReport] = useState(null);
  const VITE_BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

  useEffect(() => {
    if (!sessionId) {
      toast.error("No interview session selected");
      navigate("/interview-history");
      return;
    }
    fetchScore();
  }, [sessionId]);

  const fetchScore = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `${VITE_BACKEND_URL}/fetch-interview-score/${sessionId}`,
        {
          method: "GET",
          credentials: "include",
        },
      );

      if (!response.ok) {
        toast.error("Failed to fetch interview score");
        return;
      }

      const data = await response.json();
      if (data.success) {
        setReport(data.result);
      } else {
        toast.error(data.message || "Could not load score");
      }
    } catch (error) {
      toast.error("Internal Server Error");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div
        className="min-h-screen w-full text-white flex items-center justify-center"
        style={{ backgroundColor: "rgb(20, 20, 20)" }}
      >
        <p className="text-gray-300 text-lg animate-pulse">
          Generating your interview feedback...
        </p>
      </div>
    );
  }

  if (!report) return null;

  const evaluation = report.feedback[0];

  return (
    <div
      className="min-h-screen w-full overflow-x-hidden text-white"
      style={{ backgroundColor: "rgb(20, 20, 20)" }}
    >
      <Navbar />
      {hostSwitch == "on" && <Host />}
      {button == "on" && <AIFeature />}
      {profileTab && <ProfileTab />}
      <div className="px-4 sm:px-6 md:px-10 py-6 sm:py-10">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => navigate("/ai-interview")}
            className="min-h-[44px] lg:min-h-0 flex items-center gap-2 text-sm text-gray-400 hover:text-white mb-6 cursor-pointer"
          >
            <ArrowLeft size={16} />
            Back to Interview History
          </button>

          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-neutral-900/90 border-4 border-blue-600 rounded-2xl p-4 sm:p-6 mb-6">
            <div className="min-w-0">
              <p className="text-xs uppercase tracking-wider text-blue-600 font-semibold">
                Mock Interview Report
              </p>
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold mt-1 break-words">
                {report.positionTitle}
              </h1>
              <p className="text-sm text-gray-400 mt-1 capitalize">
                {report.targetCompany || "Company"} •{" "}
                {report.mode === "job" ? "Job" : "Internship"}
              </p>
            </div>

            <div className="flex items-center gap-3 bg-blue-600/15 border border-blue-500 rounded-xl px-4 sm:px-5 py-3 w-full sm:w-auto shrink-0">
              <Award className="text-blue-400 shrink-0" size={28} />
              <div>
                <p className="text-xs text-gray-400">Overall Score</p>
                <p className="text-2xl font-bold text-white">
                  {evaluation.score || "N/A"}
                  <span className="text-sm text-gray-400 font-normal">
                    {" "}
                    / 10
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="bg-neutral-900/80 border border-gray-800 rounded-2xl p-4 sm:p-6 mb-6">
            <h2 className="text-lg font-semibold mb-2">Summary</h2>
            <p className="text-sm text-gray-300 leading-relaxed break-words">
              {evaluation.summary ?? "N/A"}
            </p>
          </div>

          {/* Strengths & Improvements */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <div className="bg-neutral-900/80 border border-emerald-500/30 rounded-2xl p-4 sm:p-6">
              <div className="flex items-center gap-2 text-emerald-400 font-semibold mb-3">
                <CheckCircle2 size={20} />
                <h2>Strengths</h2>
              </div>
              <ul className="space-y-2 text-sm text-gray-300">
                {evaluation.strengths?.length &&
                  evaluation.strengths?.map((item, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="text-emerald-400">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
              </ul>
            </div>

            <div className="bg-neutral-900/80 border border-red-500/30 rounded-2xl p-4 sm:p-6">
              <div className="flex items-center gap-2 text-red-400 font-semibold mb-3">
                <AlertCircle size={20} />
                <h2>Areas to Improve</h2>
              </div>
              <ul className="space-y-2 text-sm text-gray-300">
                {evaluation.pointsToImprove?.length &&
                  evaluation.pointsToImprove?.map((item, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="text-red-400">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      <Testimonials />
      <Footer />
    </div>
  );
};

export default ScoreInterview;
