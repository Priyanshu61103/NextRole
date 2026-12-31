import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar.jsx";
import Testimonials from "../components/Testimonials.jsx";
import Footer from "../components/Footer.jsx";
import Host from "../components/Host.jsx";
import AIFeature from "../components/AIFeature.jsx";
import ProfileTab from "../components/ProfileTab.jsx";
import { Check, Code, Lightbulb, X } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import Spinner from "../components/Spinner.jsx";

const ResumeFeedBack = () => {
  const hostSwitch = useSelector((state) => state.hostSwitch.value);
  const button = useSelector((state) => state.button.value);
  const profileTab = useSelector((state) => state.profileTab.value);
  const location = useLocation();
  const info = location.state;
  const [spinner, setSpinner] = useState(true);

  const isDimmed = hostSwitch == "on" || button == "on";

  useEffect(() => {
    const timer = setTimeout(() => {
      setSpinner(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className="h-fit min-h-screen w-full overflow-x-hidden text-white"
      style={{ backgroundColor: "rgb(25,25,25)" }}
    >
      <Navbar />
      {hostSwitch == "on" && <Host />}
      {button == "on" && <AIFeature />}
      {profileTab && <ProfileTab />}

      {spinner && (
        <div>
          <Spinner />
        </div>
      )}

      {!spinner && (
        <div
          className={`${
            isDimmed ? "opacity-25 pointer-events-none" : "opacity-100"
          } transition-opacity px-4 sm:px-6 lg:px-0 py-6 lg:py-10`}
        >
          <div className="flex justify-center text-center">
            <div>
              <div className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-blue-500">
                Resume Feedback
              </div>
              <div className="text-sm sm:text-base text-gray-200 text-center mt-1">
                Here's a detailed breakdown of your resume
              </div>
            </div>
          </div>

          <div className="h-fit w-full rounded-xl flex justify-center items-center">
            <div className="w-full lg:w-auto">
              <div className="h-auto lg:h-50 w-full my-4 lg:m-10 bg-black rounded-3xl flex flex-col md:flex-row gap-6 lg:gap-0 justify-around items-center p-6 lg:p-10">
                <div className="h-28 w-28 sm:h-32 sm:w-32 lg:h-40 lg:w-40 shrink-0 border-2 text-white text-4xl sm:text-5xl lg:text-6xl border-blue-500 rounded-full flex justify-center items-center">
                  {info.analysis.overallScore}
                </div>
                <div className="w-full lg:w-auto text-center md:text-left">
                  <div className="text-lg lg:text-xl text-white my-2 font-semibold">
                    OVERALL SCORE
                  </div>
                  <div className="w-full lg:w-180 text-sm sm:text-base lg:text-lg text-gray-300">
                    {info.analysis.summary}
                  </div>
                </div>
              </div>

              <div
                className="h-fit w-full my-4 lg:m-10 rounded-3xl flex justify-around items-center p-4 sm:p-5"
                style={{ backgroundColor: "rgb(12,12,12)" }}
              >
                <div className="w-full lg:w-auto">
                  <div className="text-lg lg:text-xl text-white mb-4 font-semibold flex items-center gap-x-2">
                    <div className="h-8 w-8 shrink-0 border-2 border-green-700 rounded-full flex justify-center items-center">
                      <Check color="green" />
                    </div>
                    Strengths
                  </div>
                  {info.analysis.strengths.map((itr, index) => (
                    <div
                      key={index}
                      className="h-fit w-full lg:w-220 bg-black p-3 sm:p-4 rounded-xl my-3 sm:my-5 text-sm sm:text-base lg:text-lg text-gray-300 flex items-start sm:items-center justify-center gap-x-3 sm:gap-x-4"
                    >
                      <div className="h-6 w-6 shrink-0 border-2 font-semibold border-green-500 text-green-500 flex justify-center items-center rounded-full p-4">
                        {index}.
                      </div>
                      <div className="w-full lg:w-180 break-words">{itr}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="h-fit w-full my-4 lg:m-10 rounded-3xl flex justify-around items-center p-4 sm:p-5"
                style={{ backgroundColor: "rgb(12,12,12)" }}
              >
                <div className="w-full lg:w-auto">
                  <div className="text-lg lg:text-xl text-white mb-4 font-semibold flex items-center gap-x-2">
                    <div className="h-8 w-8 shrink-0 border-2 border-red-500 rounded-full flex justify-center items-center">
                      <X color="red" />
                    </div>
                    Weaknesses
                  </div>
                  {info.analysis.weaknesses.map((itr, index) => (
                    <div
                      key={index}
                      className="h-fit w-full lg:w-220 bg-black p-3 sm:p-4 rounded-xl my-3 sm:my-5 text-sm sm:text-base lg:text-lg text-gray-300 flex items-start sm:items-center justify-center gap-x-3 sm:gap-x-4"
                    >
                      <div className="h-6 w-6 shrink-0 border-2 font-semibold border-red-500 text-red-500 flex justify-center items-center rounded-full p-4">
                        {index}.
                      </div>
                      <div className="w-full lg:w-180 break-words">{itr}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="h-fit w-full my-4 lg:m-10 rounded-3xl flex justify-around items-center p-4 sm:p-5"
                style={{ backgroundColor: "rgb(12,12,12)" }}
              >
                <div className="w-full lg:w-auto">
                  <div className="text-lg lg:text-xl text-white mb-4 font-semibold flex items-center gap-x-2">
                    <div className="h-8 w-8 shrink-0 border-2 border-blue-700 rounded-full flex justify-center items-center">
                      <Lightbulb color="blue" />
                    </div>
                    Suggestions
                  </div>
                  {info.analysis.suggestions.map((itr, index) => (
                    <div
                      key={index}
                      className="h-fit w-full lg:w-220 bg-black p-3 sm:p-4 rounded-xl my-3 sm:my-5 text-sm sm:text-base lg:text-lg text-gray-300 flex items-start sm:items-center justify-center gap-x-3 sm:gap-x-4"
                    >
                      <div className="h-6 w-6 shrink-0 border-2 font-semibold border-blue-500 text-blue-500 flex justify-center items-center rounded-full p-4">
                        {index}.
                      </div>
                      <div className="w-full lg:w-180 break-words">{itr}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="h-fit w-full my-4 lg:m-10 rounded-3xl flex justify-around items-center p-4 sm:p-5"
                style={{ backgroundColor: "rgb(12,12,12)" }}
              >
                <div className="w-full lg:w-auto">
                  <div className="text-lg lg:text-xl text-white mb-4 font-semibold flex items-center gap-x-2">
                    <div className="h-8 w-8 shrink-0 border-2 border-yellow-200 rounded-full flex justify-center items-center">
                      <Code color="yellow" />
                    </div>
                    Skills Detected
                  </div>
                  <div className="w-full lg:w-220 flex flex-wrap gap-3 sm:gap-x-5">
                    {info.analysis.skills.map((itr, index) => (
                      <div
                        key={index}
                        className="h-fit w-fit bg-yellow-300 font-semibold text-black p-2 rounded-2xl my-1 lg:my-5 text-sm sm:text-base lg:text-lg flex justify-center items-center gap-x-4"
                      >
                        <div>{itr}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <Testimonials />
      <Footer />
    </div>
  );
};

export default ResumeFeedBack;