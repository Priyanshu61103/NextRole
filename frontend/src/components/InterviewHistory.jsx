import { ArrowRight, Calendar, ClipboardCheck, Dot } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const InterviewHistory = () => {
  const hostSwitch = useSelector((state) => state.hostSwitch.value);
  const button = useSelector((state) => state.button.value);
  const [interviewHistoryData, setInterviewHistoryData] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const VITE_BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

  const isDimmed = hostSwitch == "on" || button === "on";

  useEffect(() => {
    fetchInterviewHistoryData();
  }, []);

  const fetchInterviewHistoryData = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `${VITE_BACKEND_URL}/fetch-interview-data/${localStorage.getItem("userName")}`,
        {
          method: "GET",
          credentials: "include",
        },
      );

      if (!response.ok) {
        toast.error("Internal Server Error");
        return;
      }

      const data = await response.json();
      if (data.success) {
        setInterviewHistoryData(data.result || []);
        return;
      }
      toast.error("Internal Server Error");
    } catch (error) {
      toast.error("Internal Server Error");
    } finally {
      setLoading(false);
    }
  };

  const getCompanyLabel = (targetCompany) => {
    if (targetCompany === "startup") return "Startup";
    if (targetCompany === "service-based") return "Service Based";
    if (targetCompany === "product-based") return "Product Based";
    return targetCompany || "Company";
  };

  const getStatusStyles = (status) => {
    if (status === "completed") {
      return "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30";
    }
    if (status === "initialized") {
      return "bg-amber-500/15 text-amber-400 border border-amber-500/30";
    }
    return "bg-red-500/15 text-red-400 border border-red-500/30";
  };

  const formatDate = (dateString) => {
    if (!dateString) return "Recently";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div
      className={`z-20 overflow-x-hidden transition-opacity ${
        isDimmed ? "opacity-25 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-0 lg:mx-16">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold mt-8 lg:mt-10 mb-2 text-gray-300">
            Interview History
          </h1>
          <p className="text-sm text-gray-300">
            Review your past mock interviews, statuses, and feedback scores.
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <p className="text-sm text-gray-400">Loading your interviews...</p>
        )}

        {/* Empty State */}
        {!loading && interviewHistoryData.length === 0 && (
          <div className="border border-dashed border-gray-700 rounded-2xl text-center bg-neutral-900/50 p-6 sm:p-8">
            <ClipboardCheck className="mx-auto text-gray-500 mb-3" size={32} />
            <h2 className="text-lg font-medium text-gray-200">
              No mock interviews yet
            </h2>
            <p className="text-sm text-gray-400 mt-1">
              Start your first AI mock interview to see your history here.
            </p>
          </div>
        )}

        {/* Responsive Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {interviewHistoryData.map((data) => (
            <div
              key={data._id}
              className="group flex flex-col justify-between border-4 border-blue-600 rounded-2xl p-4 sm:p-5"
            >
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="p-2.5 sm:p-3 rounded-xl bg-blue-600/15 border border-blue-500 text-blue-400 shrink-0">
                  <ClipboardCheck size={24} />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap sm:flex-nowrap items-start justify-between gap-2 sm:gap-3">
                    <h2 className="font-semibold text-base sm:text-lg text-white truncate">
                      {data.positionTitle}
                    </h2>
                    <span
                      className={`text-xs font-medium capitalize rounded-full px-3 py-1 shrink-0 ${getStatusStyles(
                        data.status,
                      )}`}
                    >
                      {data.status}
                    </span>
                  </div>

                  {/* Meta Info */}
                  <div className="flex items-center flex-wrap text-sm text-gray-400 mt-1.5">
                    <span>{getCompanyLabel(data.targetCompany)}</span>
                    <Dot className="text-gray-600" />
                    <span>{data.mode === "job" ? "Job" : "Internship"}</span>
                  </div>

                  {/* Date */}
                  <div className="flex items-center gap-1.5 text-xs text-gray-400 mt-3">
                    <Calendar size={14} className="text-gray-500" />
                    <span>{formatDate(data.createdAt)}</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              {data.status === "completed" && (
                <button
                  type="button"
                  onClick={() => {
                    navigate("/score-interview", { state: { sessionId : data._id } });
                  }}
                  className="mt-5 w-full min-h-[44px] flex justify-center items-center gap-2 bg-blue-600 hover:bg-blue-500 active:scale-[0.99] text-sm text-white font-semibold rounded-xl py-2.5 transition-all cursor-pointer"
                >
                  <span>View Score</span>
                  <ArrowRight size={16} />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InterviewHistory;
