import { X } from "lucide-react";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setResumeInputButton } from "../utils/redux/slice/ResumeInputButtonSlice/resumeInputButtonSlice";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const ResumeInput = () => {
  const [positionType, setPositionType] = useState("job");
  const [positionTitle, setPositionTitle] = useState("");
  const [positionDescription, setPositionDescription] = useState("");
  const [targetCompany, setTargetCompany] = useState(
    "--select-target-company--"
  );
  const [resume, setResume] = useState("");
  const [positionTitleValidity, setPositionTitleValidity] = useState(true);
  const [positionDescriptionValidity, setPositionDescriptionValidity] =
    useState(true);
  const [resumeValidity, setResumeValidity] = useState(true);
  const [targetCompanyValidity, setTargetCompanyValidity] = useState(true);
  const [selectOpen, setSelectOpen] = useState(false);
  const navigate = useNavigate();
  const VITE_BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
  const dispatch = useDispatch();

  const submitHandler = async (event) => {
    try {
      event.preventDefault();
      if (positionTitle.trim() === "") {
        setPositionTitleValidity(false);
        return;
      }
      if (positionDescription.trim() === "") {
        setPositionDescriptionValidity(false);
        return;
      }
      if (
        targetCompany === "--select-target-company--" ||
        targetCompany === ""
      ) {
        setTargetCompanyValidity(false);
        return;
      }
      if (!resume) {
        setResumeValidity(false);
        return;
      }

      const formData = new FormData();
      formData.append("userName", localStorage.getItem("userName"));
      formData.append("mode", positionType);
      formData.append("positionTitle", positionTitle);
      formData.append("positionDescription", positionDescription);
      formData.append("targetCompany", targetCompany);
      formData.append("resume", resume);

      const response = await fetch(`${VITE_BACKEND_URL}/ai-interview-data`, {
        method: "POST",
        body: formData,
        credentials: "include",
      });

      if (!response.ok) {
        toast.error("Internal Server Error");
        return;
      }

      const data = await response.json();
      if (data.success) {
        navigate(`/ai-interview-room/${data.sessionId}`);
      }
    } catch (error) {
      toast.error("Internal Server Error");
      console.log(error);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/10 overflow-y-auto">
      <div
        className="w-full max-w-lg my-4 sm:my-0 max-h-[85dvh] sm:max-h-[90vh] overflow-y-auto border-2 sm:border-4 border-blue-500 rounded-2xl p-3.5 sm:p-6 text-white shadow-2xl"
        style={{ backgroundColor: "rgb(25,25,25)" }}
      >
        <form onSubmit={submitHandler} className="space-y-3 sm:space-y-4">
          {/* Header: Toggle + Close Button */}
          <div className="flex items-center justify-between gap-2 sm:gap-3">
            <div className="flex flex-1 gap-2 min-w-0">
              <button
                type="button"
                className={
                  positionType === "job"
                    ? "flex-1 py-1.5 sm:py-2 px-2 sm:px-3 bg-blue-500 rounded-xl sm:rounded-2xl font-bold text-sm sm:text-base transition-colors cursor-pointer"
                    : "flex-1 py-1.5 sm:py-2 px-2 sm:px-3 border-2 border-blue-500 rounded-xl sm:rounded-2xl text-sm sm:text-base font-medium hover:bg-blue-500/10 transition-colors cursor-pointer"
                }
                onClick={() => setPositionType("job")}
              >
                Job
              </button>
              <button
                type="button"
                className={
                  positionType === "internship"
                    ? "flex-1 py-1.5 sm:py-2 px-2 sm:px-3 bg-blue-500 rounded-xl sm:rounded-2xl font-bold text-sm sm:text-base transition-colors cursor-pointer"
                    : "flex-1 py-1.5 sm:py-2 px-2 sm:px-3 border-2 border-blue-500 rounded-xl sm:rounded-2xl text-sm sm:text-base font-medium hover:bg-blue-500/10 transition-colors cursor-pointer"
                }
                onClick={() => setPositionType("internship")}
              >
                Internship
              </button>
            </div>
            <button
              type="button"
              onClick={() => dispatch(setResumeInputButton())}
              className="p-1.5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer shrink-0"
              aria-label="Close"
            >
              <X size={20} />
            </button>
          </div>

          {/* Position Title */}
          <div className="w-full">
            <label
              htmlFor="positionTitle"
              className="block font-bold text-xs sm:text-base mb-1"
            >
              {positionType === "job" ? "Job Title" : "Internship Title"}
            </label>
            <input
              type="text"
              id="positionTitle"
              value={positionTitle}
              onChange={(event) => {
                setPositionTitle(event.target.value);
                setPositionTitleValidity(true);
              }}
              className={
                positionTitleValidity
                  ? "w-full border-2 sm:border-4 border-blue-600 rounded-xl sm:rounded-2xl p-2 sm:p-2.5 outline-0 bg-transparent text-sm sm:text-base"
                  : "w-full border-2 sm:border-4 border-red-600 rounded-xl sm:rounded-2xl p-2 sm:p-2.5 outline-0 bg-transparent text-sm sm:text-base"
              }
            />
            {!positionTitleValidity && (
              <p className="text-xs text-red-500 mt-1 ml-1">
                {positionType === "job"
                  ? "Job Title is Missing"
                  : "Internship Title is Missing"}
              </p>
            )}
          </div>

          {/* Position Description */}
          <div className="w-full">
            <label
              htmlFor="positionDescription"
              className="block font-bold text-xs sm:text-base mb-1"
            >
              {positionType === "job"
                ? "Job Description"
                : "Internship Description"}
            </label>
            <textarea
              id="positionDescription"
              value={positionDescription}
              rows={3}
              onChange={(event) => {
                setPositionDescription(event.target.value);
                setPositionDescriptionValidity(true);
              }}
              className={
                positionDescriptionValidity
                  ? "w-full border-2 sm:border-4 border-blue-600 rounded-xl sm:rounded-2xl p-2 sm:p-2.5 outline-0 bg-transparent text-sm sm:text-base resize-none"
                  : "w-full border-2 sm:border-4 border-red-600 rounded-xl sm:rounded-2xl p-2 sm:p-2.5 outline-0 bg-transparent text-sm sm:text-base resize-none"
              }
            />
            {!positionDescriptionValidity && (
              <p className="text-xs text-red-500 mt-1 ml-1">
                {positionType === "job"
                  ? "Job Description is Missing"
                  : "Internship Description is Missing"}
              </p>
            )}
          </div>

          {/* Target Company */}
          <div className="w-full">
            <label
              htmlFor="target-company"
              className="block font-bold text-xs sm:text-base mb-1"
            >
              Target Company
            </label>
            <select
              id="target-company"
              value={targetCompany}
              className={
                targetCompanyValidity
                  ? selectOpen
                    ? "w-full border-2 sm:border-4 border-blue-600 p-2 sm:p-2.5 rounded-xl sm:rounded-2xl rounded-b-none outline-0 bg-[rgb(25,25,25)] text-sm sm:text-base"
                    : "w-full border-2 sm:border-4 border-blue-600 p-2 sm:p-2.5 rounded-xl sm:rounded-2xl outline-0 bg-[rgb(25,25,25)] text-sm sm:text-base"
                  : "w-full border-2 sm:border-4 border-red-600 p-2 sm:p-2.5 rounded-xl sm:rounded-2xl outline-0 bg-[rgb(25,25,25)] text-sm sm:text-base"
              }
              onClick={() => setSelectOpen(!selectOpen)}
              onBlur={() => setSelectOpen(false)}
              onChange={(event) => {
                setTargetCompany(event.target.value);
                setTargetCompanyValidity(true);
              }}
            >
              <option
                value="--select-target-company--"
                className="bg-[rgb(25,25,25)] text-white font-bold"
              >
                --Select Target Company--
              </option>
              <option
                value="service-based"
                className="bg-[rgb(25,25,25)] text-white font-bold"
              >
                Service Based Companies
              </option>
              <option
                value="product-based"
                className="bg-[rgb(25,25,25)] text-white font-bold"
              >
                Product Based Companies
              </option>
              <option
                value="startup"
                className="bg-[rgb(25,25,25)] text-white font-bold"
              >
                Startup
              </option>
            </select>
            {!targetCompanyValidity && (
              <p className="text-xs text-red-500 mt-1 ml-1">
                Please Select Target Company
              </p>
            )}
          </div>

          {/* Upload Resume */}
          <div className="w-full">
            <div className="font-bold text-xs sm:text-base mb-1">
              Upload Resume
            </div>
            <label
              htmlFor="uploadResume"
              className={
                resumeValidity
                  ? "w-full bg-blue-600 hover:bg-blue-500 rounded-xl sm:rounded-2xl py-2 sm:py-2.5 px-3 flex justify-center items-center font-semibold text-sm sm:text-base cursor-pointer transition-colors truncate"
                  : "w-full bg-red-600 hover:bg-red-500 rounded-xl sm:rounded-2xl py-2 sm:py-2.5 px-3 flex justify-center items-center font-semibold text-sm sm:text-base cursor-pointer transition-colors truncate"
              }
            >
              {resume ? resume.name : "Upload"}
            </label>
            <input
              type="file"
              id="uploadResume"
              className="hidden outline-0"
              onChange={(event) => {
                setResume(event.target.files[0]);
                setResumeValidity(true);
              }}
            />
            {!resumeValidity && (
              <p className="text-xs text-red-500 mt-1 ml-1">
                Resume is Missing
              </p>
            )}
          </div>

          {/* Submit */}
          <div className="w-full flex justify-center pt-1">
            <button
              type="submit"
              className="w-full sm:w-52 bg-blue-700 hover:bg-blue-600 py-2 sm:py-2.5 px-4 font-bold flex justify-center items-center rounded-xl sm:rounded-2xl text-sm sm:text-base transition-colors cursor-pointer"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ResumeInput;
