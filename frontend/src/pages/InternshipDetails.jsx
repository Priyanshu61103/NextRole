import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";
import { useSelector } from "react-redux";
import Host from "../components/Host";
import ProfileTab from "../components/ProfileTab";
import Spinner from "../components/Spinner";
import AIFeature from "../components/AIFeature";
import { Link } from "react-router-dom";

const Details = () => {
  const hostSwitch = useSelector((state) => state.hostSwitch.value);
  const button = useSelector((state) => state.button.value);
  const details = useSelector((state) => state.details.value);
  const profileTab = useSelector((state) => state.profileTab.value);
  const [spinner, setSpinner] = useState(true);

  const isDimmed = hostSwitch == "on" || button == "on";

  let str = details.payload.skills;
  let arr = [];
  let newStr = "";
  let index = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i] != ",") newStr += str[i];
    else {
      arr[index] = newStr;
      index++;
      newStr = "";
    }
  }

  useEffect(() => {
    setTimeout(() => {
      setSpinner(false);
    }, 3000);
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
          } transition-opacity z-10`}
        >
          <div className="pt-8 lg:pt-16 px-4 sm:px-6 lg:px-0">
            <h1 className="text-blue-500 text-center text-xl sm:text-2xl font-bold">
              {details.payload.title}
            </h1>
            <div className="w-full min-h-fit flex justify-center mt-6 lg:mt-10 lg:mb-20 mb-16">
              <div className="lg:w-200 w-full max-w-2xl lg:max-w-none h-fit border-2 border-cyan-400 p-5 sm:p-8 lg:p-10 lg:pl-12 rounded-4xl">
                <div className="h-8 w-40 rounded-xl border-2 border-blue-500 text-gray-300 text-sm flex gap-x-2 justify-center items-center mb-5">
                  <img src="../target_icon.png" alt="" className="h-8 w-7" />
                  <p>Actively Hiring</p>
                </div>
                <div className="flex flex-wrap sm:flex-nowrap min-h-20 lg:h-20 gap-4 lg:gap-5 items-center mb-4 lg:mb-0">
                  <div className="flex h-16 w-16 lg:h-20 lg:w-20 shrink-0 rounded-full bg-white gap-x-2 items-center justify-around lg:mb-5 overflow-hidden">
                    <img
                      src={details.payload.imageFile}
                      alt=""
                      className="rounded-full"
                    />
                  </div>
                  <div className="min-w-0">
                    <h1 className="lg:text-3xl text-lg text-gray-300 font-semibold break-words">
                      {details.payload.company}
                    </h1>
                    <p className="lg:text-lg text-xs font-semibold text-gray-300 lg:mb-5">
                      {details.payload.domain} Role
                    </p>
                  </div>
                </div>
                <div className="flex lg:gap-x-10 gap-5 flex-wrap">
                  <div>
                    <button className="h-7 w-32 border-2 border-blue-500 flex gap-x-2 rounded-full justify-center items-center">
                      <img
                        src="../location_image.png"
                        alt=""
                        className="h-5 w-5"
                      />
                      <p className="lg:text-md text-sm font-semibold text-gray-300">
                        LOCATION
                      </p>
                    </button>
                    <p className="lg:text-md text-sm font-semibold text-gray-300 w-32 text-center">
                      {details.payload.location}
                    </p>
                  </div>
                  <div>
                    <button className="h-7 w-40 border-2 border-blue-500 flex gap-x-2 rounded-full justify-center items-center">
                      <img src="../date_icon.png" alt="" className="h-5 w-8" />
                      <p className="lg:text-md text-sm font-semibold text-gray-300">
                        START DATE
                      </p>
                    </button>
                    <h1 className="lg:text-md text-sm font-semibold text-gray-300 w-40 text-center">
                      {details.payload.startDate}
                    </h1>
                  </div>

                  <div>
                    <button className="h-7 w-32 border-2 border-blue-500 flex gap-x-2 rounded-full justify-center items-center">
                      <img
                        src="../company_logo.png"
                        alt=""
                        className="h-5 w-5"
                      />
                      <p className="text-md font-semibold text-gray-300">
                        MODE
                      </p>
                    </button>
                    <h1 className="text-md font-semibold text-gray-300 w-32 text-center">
                      {details.payload.modeOfInternship}
                    </h1>
                  </div>

                  <div>
                    <button className="h-7 w-32 border-2 border-blue-500 flex gap-x-2 rounded-full justify-center items-center">
                      <img src="../date_icon.png" alt="" className="h-5 w-5" />
                      <p className="text-md font-semibold text-gray-300">
                        APPLY BY
                      </p>
                    </button>
                    <h1 className="text-md font-semibold text-gray-300 w-32 text-center">
                      {details.payload.applyBy}
                    </h1>
                  </div>
                </div>
                <div>
                  <div className="h-0.5 lg:w-170 w-full mt-10 bg-blue-500"></div>
                  <div className="m-5 ml-0">
                    <h1 className="text-xl font-semibold text-gray-300">
                      About
                    </h1>
                    <p className="text-gray-300 mt-5 text-md font-medium">
                      {details.payload.about}
                    </p>
                  </div>
                </div>
                <div>
                  <div className="h-0.5 lg:w-170 w-full mt-10 bg-blue-500"></div>
                  <div className="m-5 ml-0">
                    <h1 className="text-xl font-semibold text-gray-300">
                      Description
                    </h1>
                    <p className="text-gray-300 mt-5 text-md font-medium">
                      {details.payload.description}
                    </p>
                  </div>
                  <div>
                    <div className="h-0.5 lg:w-170 w-full mt-10 bg-blue-500"></div>
                    <div className="m-5 ml-0">
                      <h1 className="text-xl font-semibold text-gray-300">
                        Eligiblity
                      </h1>
                      <p className="text-gray-300 mt-5 text-md font-medium">
                        {details.payload.eligibility}
                      </p>
                    </div>
                  </div>
                </div>
                {arr.length > 1 && (
                  <div>
                    <div className="h-0.5 lg:w-170 w-full mt-10 bg-blue-500"></div>
                    <div className="mt-5 ml-0">
                      <h1 className="text-xl font-semibold text-gray-300">
                        Skills
                      </h1>
                      <div className="mt-5 lg:w-185 w-full flex gap-x-4 gap-y-2 flex-wrap">
                        {arr.map((data, i) => (
                          <div key={i}>
                            <button className="min-h-10 min-w-30 rounded-full border-2 text-gray-300 border-blue-400 font-semibold p-2">
                              {data}
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                <div>
                  <div className="h-0.5 lg:w-170 w-full mt-10 bg-blue-500"></div>

                  <div className="mt-5 ml-0">
                    <h1 className="text-xl font-semibold text-gray-300">
                      Salary
                    </h1>

                    <button className="text-md font-semibold text-gray-300 border-2 border-blue-500 rounded-full min-h-10 min-w-30 p-2 mt-4">
                      {details.payload.stipend}
                    </button>
                  </div>
                </div>

                <div>
                  <div className="h-0.5 lg:w-170 w-full mt-10 bg-blue-500"></div>

                  <div className="mt-5 ml-0">
                    <h1 className="text-xl font-semibold text-gray-300">
                      Duration
                    </h1>

                    <button className="text-md font-semibold text-gray-300 border-2 border-blue-500 rounded-full min-h-10 min-w-30 p-2 mt-4">
                      {details.payload.duration}
                    </button>
                  </div>
                </div>

                <div>
                  <div className="h-0.5 lg:w-170 w-full mt-10 bg-blue-500"></div>

                  <div className="mt-5 ml-0">
                    <h1 className="text-xl font-semibold text-gray-300">
                      Number of Openings
                    </h1>

                    <button className="text-md font-semibold text-gray-300 border-2 border-blue-500 rounded-full min-h-10 min-w-30 mt-4">
                      {details.payload.numberOfOpenings}
                    </button>
                  </div>
                </div>

                <div className="h-0.5 lg:w-170 w-full mt-7 bg-blue-500"></div>
                <div className="h-20 w-full flex justify-center items-center">
                  <Link
                    to={`/apply/${details.payload._id}`}
                    state={{ mode: "internship" }}
                  >
                    <button className="h-10 w-40 text-black font-bold bg-blue-500 rounded-4xl p-5 flex items-center justify-center cursor-pointer">
                      Apply Now
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <Testimonials />
          <Footer />
        </div>
      )}
    </div>
  );
};

export default Details;