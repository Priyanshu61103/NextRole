import React from "react";
import { useSelector } from "react-redux";
import Host from "./Host";
import { Link } from "react-router-dom";
import HeroSectionJobs from "./HeroSectionJobs";
import HeroSectionInternships from "./HeroSectionInternships.jsx";
import ProfileTab from "./ProfileTab";
import AIFeature from "./AIFeature";

const Hero = () => {
  const hostSwitch = useSelector((state) => state.hostSwitch.value);
  const button = useSelector((state) => state.button.value);
  const profileTab = useSelector((state) => state.profileTab.value);

  const isDimmed = hostSwitch == "on" || button == "on";

  return (
    <div className="overflow-x-hidden z-50">
      {hostSwitch == "on" && <Host />}
      {button == "on" && <AIFeature />}
      {profileTab && <ProfileTab />}

      <div
        className={`${
          isDimmed ? "opacity-25 pointer-events-none" : "opacity-100"
        } transition-opacity z-10`}
      >
        <div
          className="min-h-fit lg:h-125 w-full flex flex-col-reverse md:flex-row items-center gap-6 lg:gap-0 p-6 sm:p-8 lg:p-10 justify-around z-0"
          style={{ backgroundColor: "rgb(20, 20 , 20)" }}
        >
          <div className="w-full md:w-auto text-center md:text-left">
            <div className="flex flex-wrap justify-center md:justify-start gap-x-2 sm:gap-x-4 text-3xl sm:text-5xl lg:text-6xl font-semibold mb-4">
              <h1 className="text-blue-500">Empower</h1>
              <h1 className="text-gray-300">Your Career</h1>
            </div>
            <div className="w-full lg:w-150 text-base sm:text-lg text-gray-300">
              <p>
                Explore opportunities from across the globe to grow, showcase
                skills, gain CV points & get hired by your dream company.
              </p>
            </div>
          </div>
          <div className="w-full max-w-sm md:max-w-md lg:w-auto lg:max-w-none flex justify-center">
            <img src="../hero_image.png" alt="" className="max-w-full h-auto" />
          </div>
        </div>

        <HeroSectionJobs />
        <HeroSectionInternships />

        <div className="px-4 sm:px-6 lg:px-0">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl text-gray-300 font-semibold mt-10 mb-2 lg:ml-15">
            AI Driven Features
          </h1>
          <p className="text-sm text-gray-300 lg:ml-15 mb-8 lg:mb-15">
            Master your concepts with AI-Powered full-length mock tests and
            Resume Analysis for 360° preparation!
          </p>
          <div className="h-auto lg:h-80 w-full flex flex-col md:flex-row justify-around items-center gap-6 lg:gap-0">
            <div className="h-auto lg:h-80 w-full max-w-110 lg:w-110 rounded-2xl border-2 border-gray-300 overflow-hidden">
              <img
                src="../ai_mock_interview_image.png"
                alt=""
                className="h-48 sm:h-56 lg:h-60 w-full lg:w-110 object-cover rounded-t-2xl border-b-2 border-b-gray-300"
              />
              <div className="min-h-20 lg:h-20 w-full lg:w-110 flex flex-wrap gap-3 justify-around items-center p-3 lg:p-0">
                <h1 className="text-lg lg:text-xl font-semibold text-blue-500">
                  AI-Driven Mock Interview
                </h1>
                <Link to="/ai-interview">
                  <button className="h-10 w-25 rounded-xl bg-blue-500 text-black font-semibold p-2 cursor-pointer">
                    Start Test
                  </button>
                </Link>
              </div>
            </div>

            <div className="h-auto lg:h-80 w-full max-w-110 lg:w-110 rounded-2xl border-2 border-gray-300 overflow-hidden">
              <img
                src="../resume-analysis.png"
                alt=""
                className="h-48 sm:h-56 lg:h-60 w-full lg:w-110 object-cover rounded-t-2xl border-b-2 border-b-gray-300"
              />
              <div className="min-h-20 lg:h-20 w-full lg:w-110 flex flex-wrap gap-3 justify-around items-center p-3 lg:p-0">
                <h1 className="text-lg lg:text-xl font-semibold text-blue-500">
                  Resume Analysis
                </h1>
                <Link to="/resume">
                  <button className="h-10 w-25 rounded-xl bg-blue-500 text-black font-semibold p-2 cursor-pointer">
                    Start
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;