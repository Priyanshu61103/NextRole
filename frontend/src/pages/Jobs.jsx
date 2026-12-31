import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";
import Filter from "../components/Filter";
import { useSelector, useDispatch } from "react-redux";
import Host from "../components/Host";
import { useNavigate } from "react-router-dom";
import { setDetails } from "../utils/redux/slice/detailSlice/detailSlice";
import ProfileTab from "../components/ProfileTab";
import { toast } from "react-toastify";
import { ChevronLeft, ChevronRight } from "lucide-react";
import AIFeature from "../components/AIFeature";

const Jobs = () => {
  const hostSwitch = useSelector((state) => state.hostSwitch.value);
  const button = useSelector((state) => state.button.value);
  const profileTab = useSelector((state) => state.profileTab.value);
  const filterButton = useSelector((state) => state.filterButton.value);
  const [jobData, setJobData] = useState([]);
  const [filteredJobData, setFilteredJobData] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const VITE_BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
  const profile = filterButton.payload.profile;
  const location = filterButton.payload.location;
  const ctc = filterButton.payload.salary;
  const experience = filterButton.payload.experience;

  const isDimmed = hostSwitch == "on" || button == "on";

  const fetchJobData = async () => {
    try {
      let jobEligibility = {};
      if (profile != "") jobEligibility.domain = profile;
      if (location != "") jobEligibility.location = location;
      if (experience != "") jobEligibility.experience = experience;
      if (ctc != "") jobEligibility.ctc = ctc;
      const response = await fetch(
        `${VITE_BACKEND_URL}/fetch-job-data?page=${page}&limit=5`,
        {
          method: "POST",
          body: JSON.stringify({ jobEligibility }),
          headers: {
            "content-type": "application/json",
          },
          credentials: "include",
        }
      );

      if (!response.ok) {
        toast.error("Internal Server Error");
        return;
      }

      const data = await response.json();

      if (data.success) {
        setJobData(data.result.jobData);
        setFilteredJobData(data.result.jobData);
        setTotalPages(data.result.totalPages);
        return;
      }
      toast.error("Job Data Not Loaded");
    } catch (error) {
      console.log(error);
      toast.error("Internal Server Error");
    }
  };

  useEffect(() => {
    fetchJobData();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page, filterButton.payload]);

  useEffect(() => {
    setPage(1);
  }, [filterButton.payload]);

  const saveDetails = (data) => {
    dispatch(setDetails(data));
    navigate("/jobdetails");
  };

  return (
    <div
      className="min-h-screen h-fit w-full text-white overflow-x-hidden"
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
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 py-6 lg:py-10">
          <Filter />
          <div className="w-full px-4 sm:px-6 lg:px-0">
            <div>
              <div className="flex justify-center mb-2">
                <h1 className="text-2xl sm:text-3xl lg:text-4xl text-gray-300 font-semibold">
                  Jobs
                </h1>
              </div>
              <div className="flex justify-center mb-6 lg:mb-10 text-center">
                <h1 className="text-sm sm:text-base lg:text-md text-gray-300">
                  Find jobs that fit your career aspirations.
                </h1>
              </div>
            </div>

            {filteredJobData.length > 0 ? (
              filteredJobData.map((job, index) => (
                <div
                  key={index}
                  className="h-auto min-h-56 lg:h-60 w-full max-w-2xl mx-auto lg:mx-0 lg:max-w-none lg:w-180 rounded-xl border-2 border-blue-500 p-4 sm:p-5 mb-6 lg:mb-10"
                  style={{ backgroundColor: "rgb(20, 20 , 20)" }}
                >
                  <div className="h-7 w-32 border-2 border-gray-200 rounded-xl flex justify-center items-center gap-1 px-2">
                    <img
                      src="../target_icon.png"
                      alt=""
                      className="h-4 w-4 object-contain flex-shrink-0"
                    />
                    <h1 className="text-xs text-blue-400 whitespace-nowrap">
                      Actively Hiring
                    </h1>
                  </div>
                  <div className="w-full lg:w-160 min-h-20 lg:h-20 flex mt-1 flex-row justify-between items-center gap-3">
                    <div className="min-w-0 flex-1">
                      <h1 className="text-lg sm:text-xl font-semibold text-gray-300 mt-4">
                        {job.title}
                      </h1>
                      <h2 className="text-sm text-gray-300 mt-1">
                        {job.company}
                      </h2>
                    </div>
                    <div className="h-fit w-16 sm:w-24 lg:w-30 relative lg:bottom-5 shrink-0">
                      <img
                        src={job.imageFile}
                        alt=""
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <div className="w-full lg:w-170 flex justify-center my-1">
                    <div className="h-0.5 w-full lg:w-170 bg-gray-200 rounded-xl opacity-20"></div>
                  </div>
                  <div className="w-full lg:w-160 min-h-20 lg:h-20 flex mt-1 flex-wrap sm:flex-nowrap flex-row justify-between items-center gap-3">
                    <div>
                      <div className="flex gap-2 mt-3 lg:mt-5">
                        <img
                          src="../location_image.png"
                          alt=""
                          className="h-4 w-4"
                        />
                        <p className="text-xs text-gray-300">{job.location}</p>
                      </div>

                      <div className="flex justify-between mt-2">
                        <div className="flex gap-2">
                          <img
                            src="../date_posted_icon.png"
                            alt=""
                            className="h-4 w-4"
                            style={{ backgroundColor: "rgb(20, 20 , 20)" }}
                          />
                          <p className="text-xs text-gray-300">
                            Posted{" "}
                            {new Date().getMonth() -
                              new Date(job.createdAt).getMonth()}{" "}
                            months ago
                          </p>
                        </div>
                      </div>
                    </div>
                    <div>
                      <button
                        className="h-9 lg:h-8 px-4 lg:px-0 lg:w-30 bg-blue-500 text-black text-sm font-semibold rounded-xl cursor-pointer"
                        onClick={() => saveDetails(job)}
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-gray-400">No Jobs Available</p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-3 sm:gap-x-5 justify-center my-6 lg:my-10 px-4">
          <button
            onClick={() => {
              page > 1 && setPage(page - 1);
            }}
            className="p-2 min-h-[44px] min-w-[44px] lg:min-h-0 lg:min-w-0 flex items-center justify-center border-2 border-blue-600 rounded-xl cursor-pointer"
          >
            <ChevronLeft />
          </button>
          <button className="p-2 min-h-[44px] min-w-[44px] lg:min-h-0 lg:min-w-0 flex items-center justify-center border-2 border-blue-600 rounded-xl">
            {page}
          </button>
          <button
            onClick={() => {
              page < totalPages && setPage(page + 1);
            }}
            className="p-2 min-h-[44px] min-w-[44px] lg:min-h-0 lg:min-w-0 flex items-center justify-center border-2 border-blue-600 rounded-xl cursor-pointer"
          >
            <ChevronRight />
          </button>
        </div>
      </div>

      <Testimonials />
      <Footer />
    </div>
  );
};

export default Jobs;