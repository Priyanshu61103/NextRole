import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { setHostSwitch } from "../utils/redux/slice/hostSlice/hostSlice";

const Host = () => {
  const hostSwitch = useSelector((state) => state.hostSwitch.value);
  const button = useSelector((state) => state.button.value);
  const dispatch = useDispatch();

  useEffect(() => {
    if (hostSwitch === "on") {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [hostSwitch]);

  if (hostSwitch !== "on") return null;

  return (
    <div
      onClick={() => dispatch(setHostSwitch())}
      className="fixed inset-0 z-80 bg-black/50"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={
          button === "on"
            ? "relative mx-auto my-2 lg:mx-0 lg:my-0 lg:left-210 lg:bottom-60 h-auto lg:h-60 w-[calc(100%-2rem)] max-w-100 lg:w-100 pt-2 p-4 lg:p-5 rounded-xl flex justify-center flex-wrap z-90"
            : "relative mx-auto my-2 lg:mx-0 lg:my-0 lg:left-210 lg:bottom-10 h-auto lg:h-60 w-[calc(100%-2rem)] max-w-100 lg:w-100 pt-2 p-4 lg:p-5 rounded-xl flex justify-center flex-wrap z-90"
        }
        style={{ backgroundColor: "rgb(20, 20, 20)" }}
      >
        <Link
          to={"/jobhost"}
          onClick={() => dispatch(setHostSwitch())}
          className="w-full lg:w-auto"
        >
          <div className="min-h-24 lg:h-30 w-full lg:w-95 text-gray-200 pl-2 p-3 lg:p-5 flex items-center border-b-2 gap-x-2 border-blue-400">
            <div className="h-14 w-14 lg:h-20 lg:w-20 pt-2 shrink-0">
              <img src="../job-icon.png" alt="" />
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="font-semibold">Jobs</h1>
              <p className="text-xs">
                Fill permanent positions with qualified professionals
              </p>
            </div>
            <div className="h-5 w-5 shrink-0">
              <img src="plus-icon-2.png" alt="" />
            </div>
          </div>
        </Link>
        <Link
          to={"/internshiphost"}
          onClick={() => dispatch(setHostSwitch())}
          className="w-full lg:w-auto"
        >
          <div className="min-h-24 lg:h-30 w-full lg:w-95 text-gray-200 pl-2 p-3 lg:p-5 flex items-center gap-x-2 border-blue-400">
            <div className="h-14 w-14 lg:h-20 lg:w-20 pt-2 shrink-0">
              <img src="../job-icon.png" alt="" />
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="font-semibold">Internships</h1>
              <p className="text-xs">
                Build your talent pipeline with emerging prospects
              </p>
            </div>
            <div className="h-5 w-5 shrink-0">
              <img src="plus-icon-2.png" alt="" />
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Host;