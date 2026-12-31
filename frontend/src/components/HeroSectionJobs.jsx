import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setDetails } from "../utils/redux/slice/detailSlice/detailSlice";
import { toast } from "react-toastify";

const getVisibleCount = (width) => {
  if (width >= 1024) return 4; // Laptop / Desktop
  if (width >= 640) return 2; // Tablet
  return 1; // Phone
};

const HeroSectionJobs = () => {
  const [counter1, setCounter1] = useState(0);
  const [jobData, setJobData] = useState([]);
  const [visibleCount, setVisibleCount] = useState(() =>
    typeof window !== "undefined" ? getVisibleCount(window.innerWidth) : 4
  );
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const VITE_BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

  useEffect(() => {
    const handleResize = () => {
      const nextCount = getVisibleCount(window.innerWidth);
      setVisibleCount(nextCount);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Keep counter1 valid when screen size or jobData length changes
  const maxStartIndex = Math.max(0, jobData.length - visibleCount);
  useEffect(() => {
    if (counter1 > maxStartIndex) {
      setCounter1(maxStartIndex);
    }
  }, [maxStartIndex, counter1]);

  const fetchJobData = async () => {
    try {
      const response = await fetch(`${VITE_BACKEND_URL}/fetch-job-data`, {
        method: "POST",
        credentials: "include",
        body: JSON.stringify({ jobEligibility: {} }),
        headers: {
          "content-type": "application/json",
        },
      });

      if (!response.ok) {
        toast.error("Internal Server Error");
        return;
      }

      const data = await response.json();

      if (data.success) {
        setJobData(data.result.jobData);
        return;
      }
      console.log(data.message);
      toast.error("Job Data Not Loaded");
    } catch (error) {
      console.log(error);
      toast.error("Internal Server Error");
    }
  };

  useEffect(() => {
    fetchJobData();
  }, []);

  const saveDetails = (data) => {
    dispatch(setDetails(data));
    navigate("/jobdetails");
  };

  const visibleJobs = jobData.slice(counter1, counter1 + visibleCount);

  return (
    <div className="px-4 sm:px-6 lg:px-8 overflow-x-hidden">
      <div className="lg:ml-7">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold mt-10 mb-2 text-gray-300">
          Jobs
        </h1>
        <p className="text-sm text-gray-300 mb-5">
          Find jobs that fit your career aspirations.
        </p>
      </div>

      <div className="w-full flex items-center gap-2 sm:gap-4">
        <button
          disabled={counter1 === 0}
          className="min-h-[44px] min-w-[32px] sm:min-w-[44px] flex items-center justify-center shrink-0 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
          onClick={() => setCounter1((prev) => Math.max(0, prev - 1))}
          aria-label="Previous jobs"
        >
          <img src="less_than_icon.png" alt="Previous" className="h-5 w-3" />
        </button>

        <div className="flex-1 min-w-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {visibleJobs.length > 0 ? (
            visibleJobs.map((job, index) => (
              <div
                key={job._id || counter1 + index}
                className="min-h-56 lg:h-60 w-full rounded-xl border-2 border-blue-500 p-4 lg:p-5 flex flex-col justify-between"
                style={{ backgroundColor: "rgb(20, 20, 20)" }}
              >
                <div>
                  <div className="h-7 w-fit px-2 border-2 border-gray-200 rounded-xl flex justify-center items-center gap-1">
                    <img src="../target_icon.png" alt="" className="h-5 w-5" />
                    <h1 className="text-xs text-blue-200">Actively Hiring</h1>
                  </div>
                  <div className="w-full min-h-20 flex justify-between gap-2 mt-2">
                    <div className="min-w-0 flex-1">
                      <h1 className="text-lg font-semibold text-gray-300 mt-2 truncate">
                        {job.title}
                      </h1>
                      <h2 className="text-sm text-gray-300 mt-1 truncate">
                        {job.company}
                      </h2>
                    </div>
                    <div className="shrink-0">
                      <img
                        src={job.imageFile}
                        alt={job.company}
                        className="h-14 w-14 lg:h-16 lg:w-16 object-contain"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <div className="h-0.5 w-full bg-gray-200 rounded-xl opacity-20 my-2"></div>

                  <div className="flex items-center gap-2 mt-3">
                    <img
                      src="../location_image.png"
                      alt=""
                      className="h-4 w-4 shrink-0"
                    />
                    <p className="text-xs text-gray-300 truncate">
                      {job.location}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 justify-between items-center mt-2">
                    <div className="flex items-center gap-2">
                      <img
                        src="../date_posted_icon.png"
                        alt=""
                        className="h-4 w-4 shrink-0"
                      />
                      <p className="text-xs text-gray-300">Posted 1 week ago</p>
                    </div>
                    <button
                      onClick={() => saveDetails(job)}
                      className="h-8 px-3 bg-blue-500 hover:bg-blue-400 text-black text-xs sm:text-sm font-semibold rounded-xl cursor-pointer transition-colors"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-400 col-span-full py-6">
              No Jobs Available
            </p>
          )}
        </div>

        <button
          disabled={counter1 >= maxStartIndex}
          className="min-h-[44px] min-w-[32px] sm:min-w-[44px] flex items-center justify-center shrink-0 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
          onClick={() =>
            setCounter1((prev) => Math.min(maxStartIndex, prev + 1))
          }
          aria-label="Next jobs"
        >
          <img src="more_than_icon.png" alt="Next" className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};

export default HeroSectionJobs;