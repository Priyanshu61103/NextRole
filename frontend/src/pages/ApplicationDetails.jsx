import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { useSelector } from "react-redux";
import Jobs from "./Jobs";
import {
  ArrowBigRight,
  DollarSign,
  History,
  IndianRupee,
  Layers,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Host from "../components/Host";
import AIFeature from "../components/AIFeature";
import ProfileTab from "../components/ProfileTab";

const ApplicationDetails = () => {
  const details = useSelector((state) => state.details.value);
  const navigate = useNavigate();
  const [applicantsData, setApplicantsData] = useState([]);
  const hostSwitch = useSelector((state) => state.hostSwitch.value);
  const profileTab = useSelector((state) => state.profileTab.value);
  const button = useSelector((state) => state.button.value);
  const VITE_BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
  const applicationsHandler = async () => {
    try {
      const response = await fetch(
        `/api/load-applicants/${details.payload._id}`,
        {
          method: "GET",
          headers: {
            "content-type": "application/json",
          },
          credentials: "include",
        },
      );

      const data = await response.json();
      if (data.success) {
        console.log(data.result);
        setApplicantsData(data.result);
        return;
      }
      toast.error("Internal Server Error");
    } catch (error) {
      console.log(error);
      toast.error("Internal Server Error");
    }
  };

  useEffect(() => {
    applicationsHandler();
  }, []);

  return (
    <div className="h-fit min-h-screen w-full overflow-x-hidden lg:w-screen bg-[rgb(25,25,25)]">
      <Navbar />
      {hostSwitch == "on" && <Host />}
      {button == "on" && <AIFeature />}
      {profileTab && <ProfileTab />}
      <div className="flex flex-col justify-around gap-6 lg:gap-10 pb-8">
        <div className="mx-4 sm:mx-6 lg:mx-10 p-4 sm:p-6 lg:p-4 lg:py-8 h-auto lg:h-80 border-2 border-blue-600 rounded-2xl flex flex-col-reverse md:flex-row gap-6 lg:gap-0 justify-around items-center">
          <div className="w-full md:flex-1 min-w-0 text-center md:text-left">
            <h1 className="text-2xl sm:text-3xl lg:text-5xl text-white font-bold break-words">
              {details.payload.title}
            </h1>
            <h3 className="text-xl sm:text-2xl lg:text-3xl text-white my-2 lg:my-4">
              {details.payload.company}
            </h3>
            <div className="flex flex-wrap justify-center md:justify-start gap-3 lg:gap-x-10">
              <div className="border-2 border-blue-600 rounded-full w-fit p-2 flex mt-2 lg:mt-5 justify-center items-center">
                <img src="/target_icon.png" alt="" className="h-8 w-fit" />
                <p className="text-xs sm:text-sm text-gray-300 font-bold mt-1">
                  {details.payload.numberOfOpenings} Openings Available
                </p>
              </div>
              <div className="border-2 border-blue-600 rounded-full w-fit p-2 flex gap-x-2 mt-2 lg:mt-5 justify-center items-center">
                <History className="text-blue-600 shrink-0" />
                <p className="text-xs sm:text-sm text-gray-300 font-bold mt-1">
                  Atleast {details.payload.experience} Years Tech Experience
                  Required
                </p>
              </div>
              <div className="border-2 border-blue-600 rounded-full w-fit p-2 flex mt-2 lg:mt-5 justify-center items-center">
                <IndianRupee className="text-blue-600 shrink-0" />
                <p className="text-xs sm:text-sm text-gray-300 font-bold mt-1">
                  {details.payload.ctc} CTC
                </p>
              </div>
            </div>
            <button
              onClick={() => navigate("/jobdetails")}
              className="min-h-[44px] lg:min-h-0 p-3 lg:p-4 rounded-2xl bg-blue-600 font-bold flex items-center gap-x-1 mt-5 mx-auto md:mx-0"
            >
              More Details
              <ArrowBigRight />
            </button>
          </div>
          <div className="shrink-0">
            <img
              src={details.payload.imageFile}
              alt=""
              className="h-32 w-32 sm:h-44 sm:w-44 lg:h-60 lg:w-60 rounded-full border-4 border-blue-600 object-cover"
            />
          </div>
        </div>
        <div className="h-fit mx-4 sm:mx-6 lg:mx-10 rounded-2xl p-2 sm:p-4 lg:p-5">
          <div>
            <div className="flex gap-x-2 items-center text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-300">
              <Layers className="w-8 h-8 sm:w-10 sm:h-10 lg:w-[50px] lg:h-[50px] shrink-0" />
              <h1>Applications</h1>
            </div>
            <h2 className="text-gray-200 text-sm sm:text-md font-semibold">
              Here are all the candidates who applied in this job
            </h2>
          </div>
          <div className="flex flex-col justify-around gap-5 mt-5">
            {applicantsData.length &&
              applicantsData.map((data) => (
                <div className="border-2 border-blue-600 rounded-2xl h-fit w-full p-4">
                  <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-200 break-words">
                    {data.firstName} {data.lastName}
                  </h1>
                  <h2 className="text-sm text-gray-200 mt-2 break-all">
                    Email ID : {data.email}
                  </h2>
                  <h2 className="text-sm text-gray-200 mt-2">
                    Phone Number : {data.mobileNumber}
                  </h2>
                  <h2 className="text-sm text-gray-200 mt-2">
                    Ready to join : {data.join}
                  </h2>
                  <div className="my-2 text-sm">
                    <h1 className={"text-gray-300"}>Resume</h1>
                    <a href={data.resume}>
                      <button className="flex text-gray-200 text-xs justify-center items-center gap-x-2 border-2 border-blue-600 rounded-2xl p-2 mt-1 max-w-full">
                        <button className="border-2 border-gray-300 rounded-lg shrink-0">
                          <img src="/pdfIcon.png" alt="" className="h-7 w-7" />
                        </button>
                        <span className="truncate">
                          {data.firstName} {data.lastName} Resume
                        </span>
                      </button>
                    </a>
                  </div>
                  <div
                    className={
                      data.atsScore >= 80
                        ? "text-green-700 text-xs flex gap-x-2 items-center"
                        : data.atsScore >= 50
                          ? "text-amber-200 text-xs flex gap-x-2 items-center"
                          : "text-red-500 text-xs flex gap-x-2 items-center"
                    }
                  >
                    <div
                      className={
                        data.atsScore >= 80
                          ? "h-2 w-2 rounded-full bg-green-700 shrink-0"
                          : data.atsScore >= 50
                            ? "h-2 w-2 rounded-full bg-amber-200 shrink-0"
                            : "h-2 w-2 rounded-full bg-red-700 shrink-0"
                      }
                    ></div>
                    Resume Has an Ats Score of {data.atsScore}
                  </div>
                  <div className="border-2 border-blue-600 rounded-full w-fit text-blue-600 text-xs mt-4 mb-2 p-2">
                    Q: Why you should hire me ?
                  </div>
                  <div className="w-full lg:w-200 text-gray-200 text-xs mb-2 break-words">
                    {data.hire}
                  </div>
                  <Link
                    to="/candidate-profile"
                    state={{ id: data.applicantId }}
                  >
                    <button className="w-full max-w-40 lg:w-40 min-h-[44px] lg:min-h-0 p-2 bg-blue-600 rounded-2xl mt-3 text-md text-white font-semibold">
                      View Profile
                    </button>
                  </Link>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplicationDetails;
