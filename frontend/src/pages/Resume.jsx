import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";
import { useSelector } from "react-redux";
import Host from "../components/Host";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import ProfileTab from "../components/ProfileTab";
import { X } from "lucide-react";
import AIFeature from "../components/AIFeature";

const Resume = () => {
  const hostSwitch = useSelector((state) => state.hostSwitch.value);
  const button = useSelector((state) => state.button.value);
  const profileTab = useSelector((state) => state.profileTab.value);
  const [submitResume, setSubmitResume] = useState(0);
  const [submitResume2, setSubmitResume2] = useState(0);
  const [resumeAnalyzerData, setresumeAnalyzerData] = useState({
    resume: "",
  });
  const VITE_BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
  const navigate = useNavigate();

  const resumeHandler = () => {
    submitResume == 1 ? setSubmitResume(0) : setSubmitResume(1);
  };

  const resumeHandler2 = () => {
    submitResume2 == 1 ? setSubmitResume2(0) : setSubmitResume2(1);
  };

  const handler = (e) => {
    setresumeAnalyzerData({ ...resumeAnalyzerData, resume: e.target.files[0] });
  };

  const submitHandler = async (e) => {
    try {
      e.preventDefault();
      console.log(resumeAnalyzerData);
      if (resumeAnalyzerData.resume == "") {
        alert("Please Attach Resume First...");
        return;
      }
      const formData = new FormData();
      formData.append("resumeAnalysis", resumeAnalyzerData.resume);
      const response = await fetch(`${VITE_BACKEND_URL}/analyze-resume`, {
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
        console.log(data);
        navigate("/resume-feedback", { state: { analysis: data.result } });
      } else {
        toast.error("Resume Not Analyzed Successfully...");
      }
      setresumeAnalyzerData({
        resume: "",
      });
    } catch (error) {
      console.log(error);
      toast.error("Internal Server Error");
    }
  };

  const isDimmed = hostSwitch == "on" || button == "on";

  const renderUploadModal = (isOpen, closeHandler) => {
    if (isOpen != 1) return null;

    return (
      <div
        onClick={closeHandler}
        className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-xl p-5 sm:p-6 border-2 border-blue-500 shadow-2xl"
          style={{ backgroundColor: "rgb(20, 20, 20)" }}
        >
          <div className="flex justify-between items-center gap-2 mb-6">
            <h1 className="text-blue-500 text-2xl sm:text-3xl font-bold">
              Scan Your Resume
            </h1>
            <button
              type="button"
              onClick={closeHandler}
              aria-label="Close modal"
              className="shrink-0 text-gray-300 hover:text-white cursor-pointer"
            >
              <X />
            </button>
          </div>

          <div className="w-full py-6 sm:py-10 flex justify-center items-center">
            <form
              onSubmit={submitHandler}
              className="flex flex-col items-center gap-5 w-full"
            >
              <label
                htmlFor="resumeButton"
                className="h-14 w-full max-w-60 flex justify-center items-center p-4 font-bold rounded-xl text-blue-500 border-2 border-blue-500 hover:bg-blue-500/10 transition-colors cursor-pointer"
              >
                Scan Your Resume
              </label>
              <input
                type="file"
                name="resume"
                id="resumeButton"
                className="hidden"
                onChange={handler}
              />
              <button
                type="submit"
                className="h-14 w-full max-w-55 bg-blue-500 hover:bg-blue-400 rounded-xl p-4 flex justify-center items-center transition-colors cursor-pointer"
              >
                <span className="text-md text-black font-bold">Submit</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div
      className="h-fit min-h-screen w-full overflow-x-hidden text-white"
      style={{ backgroundColor: "rgb(25,25,25)" }}
    >
      <Navbar />
      {hostSwitch == "on" && <Host />}
      {button == "on" && <AIFeature />}
      {profileTab && (
        <div
          className={
            hostSwitch == "on"
              ? "flex justify-center lg:justify-end z-100 relative my-4 lg:my-0 lg:bottom-67 lg:right-5"
              : "flex justify-center lg:justify-end z-100 relative my-4 lg:my-0 lg:bottom-7 lg:right-5"
          }
        >
          <ProfileTab />
        </div>
      )}

      <div
        className={`${
          hostSwitch == "on"
            ? profileTab
              ? "relative lg:bottom-155 z-10 flex flex-col lg:flex-row gap-8 lg:gap-10 m-4 sm:m-6 lg:m-7 lg:mx-20"
              : "relative lg:bottom-65 z-10 flex flex-col lg:flex-row gap-8 lg:gap-10 m-4 sm:m-6 lg:m-7 lg:mx-20"
            : profileTab
              ? "relative lg:bottom-90 z-10 flex flex-col lg:flex-row gap-8 lg:gap-10 m-4 sm:m-6 lg:m-7 lg:mx-20"
              : "z-10 flex flex-col lg:flex-row gap-8 lg:gap-10 m-4 sm:m-6 lg:m-7 lg:mx-20"
        } ${isDimmed ? "opacity-25" : "opacity-100"}`}
      >
        <div className="w-full lg:w-150">
          <h1 className="text-base sm:text-lg lg:text-xl text-gray-300 font-semibold mb-4 lg:mb-10">
            SCORE MY RESUME - FREE RESUME CHECKER
          </h1>
          <h1 className="text-3xl sm:text-4xl lg:text-6xl text-blue-500 font-bold mb-6 lg:mb-10">
            Get expert feedback on your resume, instantly
          </h1>
          <h1 className="text-base sm:text-lg lg:text-xl text-gray-300 mb-6 lg:mb-10">
            Our free AI-powered resume checker scores your resume on key
            criteria recruiters and hiring managers look for. Get actionable
            steps to revamp your resume and land more interviews.
          </h1>

          <div>
            <button
              className="h-14 lg:h-15 w-full max-w-55 lg:w-55 bg-blue-500 rounded-xl p-4 lg:p-5 flex gap-x-1 justify-center items-center"
              onClick={resumeHandler}
            >
              <img src="../download.png" alt="" className="h-8 w-8" />
              <h1 className="text-md text-black font-bold">Scan your Resume</h1>
            </button>
          </div>
        </div>

        <div className="relative lg:bottom-2 lg:left-20 flex justify-center">
          <img src="../resume.png" alt="" className="max-w-full h-auto" />
        </div>
      </div>

      {renderUploadModal(submitResume, resumeHandler)}

      <div
        className={`${
          hostSwitch === "on"
            ? profileTab
              ? "flex justify-center px-4 sm:px-6 lg:px-0 relative lg:bottom-145 text-gray-300 text-base sm:text-lg lg:text-xl"
              : "flex justify-center px-4 sm:px-6 lg:px-0 relative lg:bottom-65 text-gray-300 text-base sm:text-lg lg:text-xl"
            : profileTab
              ? "flex justify-center px-4 sm:px-6 lg:px-0 relative lg:bottom-80 text-gray-300 text-base sm:text-lg lg:text-xl"
              : "flex justify-center px-4 sm:px-6 lg:px-0 text-gray-300 text-base sm:text-lg lg:text-xl"
        } ${isDimmed ? "opacity-25" : ""}`}
      >
        <div className="h-auto lg:h-100 w-full max-w-180 lg:w-180 my-6 lg:my-0">
          <p className="mb-5">
            On average, only 15% of resumes get past applicant tracking systems
            (ATS) and into the hands of recruiters. But what is an ATS, and how
            can you ensure your resume isn’t lost in the digital abyss?
          </p>

          <p className="mb-5">
            An ATS is a software program that companies use to screen resumes
            for skills and qualifications from the job description.
          </p>

          <p className="mb-5">
            To make it through, you’ll need an ATS-friendly resume template with
            clear formatting and relevant keywords, and our ATS Resume Checker
            is here to help.
          </p>

          <p className="mb-5">
            Upload your resume for on-the-spot tips to improve your score.
            Implement changes from any device with MyPerfectResume’s Resume
            Builder and create your job-winning resume in minutes.
          </p>
        </div>
      </div>

      <div
        className={`${
          hostSwitch === "on"
            ? profileTab
              ? "relative lg:bottom-145 text-gray-300 text-md"
              : "relative lg:bottom-65 text-gray-300 text-md"
            : profileTab
              ? "relative lg:bottom-80 text-gray-300 text-md"
              : "text-gray-300 text-md"
        } ${isDimmed ? "opacity-25" : ""}`}
      >
        <div className="flex justify-center mb-6 lg:mb-10 px-4 text-center">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl text-blue-500 font-semibold">
            Scan your Resume for ATS
          </h1>
        </div>

        <div className="flex justify-center px-4">
          <div>
            <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-full border-4 border-blue-500 flex justify-center items-center">
              <h1 className="text-gray-300 text-base sm:text-xl font-bold">
                1
              </h1>
            </div>
          </div>
          <div className="h-1 w-12 sm:w-28 lg:w-40 bg-gray-300 relative top-4"></div>

          <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-full border-4 border-gray-300 flex justify-center items-center">
            <h1 className="text-gray-300 text-base sm:text-xl font-bold">2</h1>
          </div>
          <div className="h-1 w-12 sm:w-28 lg:w-40 bg-gray-300 relative top-4"></div>

          <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-full border-4 border-gray-300 flex justify-center items-center">
            <h1 className="text-gray-300 text-base sm:text-xl font-bold">3</h1>
          </div>
        </div>

        <div className="flex justify-center gap-x-4 sm:gap-x-16 lg:gap-x-28 mt-2 px-4 text-xs sm:text-sm lg:text-base text-center">
          <div className="font-bold text-blue-500">
            <h1>Upload Resume</h1>
          </div>

          <div className="text-gray-300 relative lg:right-2.5">
            <h1>ATS Scan</h1>
          </div>

          <div className="text-gray-300">
            <h1>View Results</h1>
          </div>
        </div>

        <div className="flex justify-center mt-8 lg:mt-10 px-4 lg:px-0">
          <div className="h-auto py-8 lg:py-0 lg:h-100 w-full max-w-200 lg:w-200 rounded-xl border-2 border-dotted border-gray-300 px-4">
            <div className="flex justify-center">
              <img
                src="../download-2.png"
                alt=""
                className="h-28 w-28 sm:h-36 sm:w-36 lg:h-40 lg:w-40"
              />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-blue-500 flex justify-center text-center">
                Drag and drop a file here
              </h1>
            </div>
            <div>
              <h1 className="text-sm lg:text-md text-gray-300 flex justify-center mt-2 text-center">
                Files we can read: DOC,PDF
              </h1>
            </div>

            <div className="flex justify-center mt-6 lg:mt-10">
              <button
                className="h-14 lg:h-15 w-full max-w-55 lg:w-55 bg-blue-500 rounded-xl p-4 lg:p-5 flex gap-x-1 justify-center items-center"
                onClick={resumeHandler2}
              >
                <img src="../download.png" alt="" className="h-8 w-8" />
                <h1 className="text-md text-black font-bold">
                  Scan your Resume
                </h1>
              </button>
            </div>
          </div>
        </div>

        {renderUploadModal(submitResume2, resumeHandler2)}

        <div>
          <div className="flex justify-center my-8 lg:my-10 px-4 text-center">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl text-blue-100 font-semibold">
              How we Enhance your Resume
            </h1>
          </div>
        </div>

        <div className="h-auto lg:h-120 w-full flex items-center justify-center mt-8 lg:mt-10 py-6 lg:py-0 px-4 lg:px-0 bg-blue-100">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap justify-items-center lg:justify-center gap-4 sm:gap-6 lg:gap-10 w-full">
            <div
              className="h-auto min-h-44 lg:h-50 w-full max-w-80 lg:w-80 rounded-xl lg:ml-10 border-2 border-blue-500 p-4"
              style={{ backgroundColor: "rgb(25,25,25)" }}
            >
              <h1 className="font-bold text-xl text-blue-500 mb-5">
                Optimized for ATS
              </h1>
              <p className="font-semibold text-md text-gray-300">
                Use our Resume Builder to implement expert-recommended updates
                designed to optimize your resume for ATS screening.
              </p>
            </div>
            <div
              className="h-auto min-h-44 lg:h-50 w-full max-w-80 lg:w-80 rounded-xl lg:ml-10 border-2 border-blue-500 p-4"
              style={{ backgroundColor: "rgb(25,25,25)" }}
            >
              <h1 className="font-bold text-xl text-blue-500 mb-5">
                Professional summary
              </h1>
              <p className="font-semibold text-md text-gray-300">
                A professional summary at the top of your resume grabs the
                hiring manager's attention with a brief snapshot of your top
                skills and qualifications.
              </p>
            </div>

            <div
              className="h-auto min-h-44 lg:h-50 w-full max-w-80 lg:w-80 rounded-xl lg:ml-10 border-2 border-blue-500 p-4"
              style={{ backgroundColor: "rgb(25,25,25)" }}
            >
              <h1 className="font-bold text-xl text-blue-500 mb-5">
                Optimal length
              </h1>
              <p className="font-semibold text-md text-gray-300">
                Aim for a concise, one-page resume. This length allows employers
                to review essential information without potential distractions.
              </p>
            </div>

            <div
              className="h-auto min-h-44 lg:h-50 w-full max-w-80 lg:w-80 rounded-xl lg:ml-10 border-2 border-blue-500 p-4"
              style={{ backgroundColor: "rgb(25,25,25)" }}
            >
              <h1 className="font-bold text-xl text-blue-500 mb-5">
                Comprehensiveness
              </h1>
              <p className="font-semibold text-md text-gray-300">
                A comprehensive resume includes contact information, a
                professional summary, industry-relevant skills, work experience,
                and education.
              </p>
            </div>

            <div
              className="h-auto min-h-44 lg:h-50 w-full max-w-80 lg:w-80 rounded-xl lg:ml-10 border-2 border-blue-500 p-4"
              style={{ backgroundColor: "rgb(25,25,25)" }}
            >
              <h1 className="font-bold text-xl text-blue-500 mb-5">
                Measurable results
              </h1>
              <p className="font-semibold text-md text-gray-300">
                Our resume scanner checks your work history section for
                measurable accomplishments that demonstrate impressive
                achievements in past roles.
              </p>
            </div>

            <div
              className="h-auto min-h-44 lg:h-50 w-full max-w-80 lg:w-80 rounded-xl lg:ml-10 border-2 border-blue-500 p-4"
              style={{ backgroundColor: "rgb(25,25,25)" }}
            >
              <h1 className="font-bold text-xl text-blue-500 mb-5">
                Contact information
              </h1>
              <p className="font-semibold text-md text-gray-300">
                Display your phone number and email so employers can get in
                touch. Explore resume examples to see how to list your contact
                information.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div
        className={`${
          hostSwitch === "on"
            ? profileTab
              ? "relative lg:bottom-85 text-gray-300 text-lg"
              : "relative lg:bottom-5 text-gray-300 text-lg"
            : profileTab
              ? "relative lg:bottom-80 text-gray-300 text-lg"
              : "text-gray-300 text-lg"
        } ${isDimmed ? "opacity-25" : ""}`}
      >
        <Testimonials />
        <Footer />
      </div>
    </div>
  );
};

export default Resume;