import React from "react";
import Navbar from "../components/Navbar.jsx";
import Testimonials from "../components/Testimonials.jsx";
import Footer from "../components/Footer.jsx";
import ProfileTab from "../components/ProfileTab.jsx";
import Host from "../components/Host.jsx";
import { useSelector, useDispatch } from "react-redux";
import { ArrowBigRight } from "lucide-react";
import ResumeInput from "../components/ResumeInput.jsx";
import { setResumeInputButton } from "../utils/redux/slice/ResumeInputButtonSlice/resumeInputButtonSlice.js";
import InterviewHistory from "../components/InterviewHistory.jsx";
import AIFeature from "../components/AIFeature.jsx";

const Interview = () => {
  const hostSwitch = useSelector((state) => state.hostSwitch.value);
  const button = useSelector((state) => state.button.value);
  const profileTab = useSelector((state) => state.profileTab.value);
  const resumeInputButton = useSelector(
    (state) => state.resumeInputButton.value
  );
  const dispatch = useDispatch();

  const isDimmed = hostSwitch == "on" || button == "on";

  return (
    <div
      className="h-fit min-h-screen w-full overflow-x-hidden text-white"
      style={{ backgroundColor: "rgb(25,25,25)" }}
    >
      <Navbar />
      {hostSwitch == "on" && <Host />}
      {button == "on" && <AIFeature />}
      {profileTab && <ProfileTab />}

      <div
        className={`${
          isDimmed ? "opacity-25 pointer-events-none" : "opacity-100"
        } transition-opacity z-10`}
      >
        {/* Hero Section */}
        <div className="flex gap-10 m-4 sm:m-6 lg:m-7">
          <div className="h-auto lg:h-100 w-full bg-blue-100 flex flex-col-reverse md:flex-row justify-around items-center gap-6 lg:gap-0 p-6 sm:p-8 lg:p-0 rounded-2xl z-10">
            <div className="w-full md:w-auto text-center md:text-left">
              <div className="w-full lg:w-160 text-gray-800 text-3xl sm:text-4xl lg:text-6xl font-bold">
                AI Mock Interview Practice
              </div>
              <div className="text-gray-700 font-semibold mt-4 lg:mt-5 text-base lg:text-lg">
                Master your concepts with full-length AI-Powered mock interviews
                for 360° preparation!
              </div>
              <button
                type="button"
                className="bg-black text-white p-3 sm:p-4 flex gap-x-4 mt-6 lg:mt-10 rounded-2xl mx-auto md:mx-0 cursor-pointer"
                onClick={() => dispatch(setResumeInputButton())}
              >
                <span className="font-bold">Start Interview</span>
                <ArrowBigRight />
              </button>
            </div>
            <div className="w-full max-w-xs md:max-w-sm lg:w-auto lg:max-w-none flex justify-center">
              <img src="../faang-logo.webp" alt="" className="max-w-full h-auto" />
            </div>
          </div>
        </div>

        {/* Resume Input Modal Overlay */}
        {resumeInputButton && (
          <div
            onClick={() => dispatch(setResumeInputButton())}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            >
              <ResumeInput />
            </div>
          </div>
        )}

        <div className="text-gray-300 text-lg">
          <InterviewHistory />
          <Testimonials />
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default Interview;