import { Edit, Layers, LogOut, X } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setProfileTab } from "../utils/redux/slice/profileTabSlice/profileTabSlice";
import { Link, useNavigate } from "react-router-dom";

const ProfileTab = () => {
  const profileData = useSelector((state) => state.profileData.value);
  const profileTab = useSelector((state) => state.profileTab.value);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [status, setStatus] = useState("logged in");
  const user = localStorage.getItem("user");

  useEffect(() => {
    if (profileTab) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [profileTab]);

  const logOutHandler = () => {
    localStorage.removeItem("userName");
    localStorage.removeItem("user");
    dispatch(setProfileTab());
    setStatus("logged out");
    navigate("/");
    return;
  };

  if (!profileTab || !profileData || !profileData.payload) return null;

  return (
    <div
      onClick={() => dispatch(setProfileTab())}
      className="fixed inset-0 z-90 bg-black/50 flex justify-center lg:justify-end items-start p-4 lg:pt-20 lg:pr-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="h-fit w-[calc(100vw-2rem)] max-w-80 lg:w-80 p-4 lg:p-5 flex flex-wrap justify-center items-around text-gray-100 rounded-xl bg-[rgb(49,49,49)] shadow-2xl"
      >
        <div className="w-full flex justify-between items-center gap-2">
          <h2 className="text-xs sm:text-base break-all">
            {profileData.payload.email}
          </h2>
          <X
            className="shrink-0 cursor-pointer"
            onClick={() => dispatch(setProfileTab())}
          />
        </div>
        <div className="w-full flex justify-center">
          <div className="w-full lg:w-auto">
            <div className="my-4">
              <Link
                to={
                  user == "candidate"
                    ? "/candidate-profile"
                    : "/recruiter-profile"
                }
                onClick={() => dispatch(setProfileTab())}
              >
                <img
                  src={profileData.payload.profilePhoto}
                  alt=""
                  className="h-20 w-20 border-4 border-blue-600 rounded-full mx-auto lg:mx-0 lg:relative lg:left-20"
                />
              </Link>
              <h1 className="text-center text-xl font-semibold mt-2">
                Hi, {profileData.payload.firstName} {profileData.payload.lastName}
              </h1>
              <h1 className="text-center text-sm font-semibold text-gray-100">
                {localStorage.getItem("user")?.charAt(0).toUpperCase() +
                  localStorage.getItem("user")?.slice(1)}
              </h1>
            </div>
            <div className="w-full lg:w-60 border-4 border-blue-600 rounded-2xl">
              <Link
                to={
                  user == "student"
                    ? "/student-edit-profile"
                    : "/recruiter-edit-profile"
                }
                onClick={() => dispatch(setProfileTab())}
              >
                <button className="h-12 w-full lg:w-58 flex justify-center items-center gap-x-2 border-b-4 border-blue-600 font-semibold cursor-pointer">
                  <Edit />
                  Edit Profile
                </button>
              </Link>
              <Link
                to="/my-applications"
                onClick={() => dispatch(setProfileTab())}
              >
                <button className="h-12 w-full lg:w-58 flex justify-center items-center gap-x-2 border-b-4 border-blue-600 font-semibold cursor-pointer">
                  <Layers />
                  My Applications
                </button>
              </Link>
              <button
                onClick={logOutHandler}
                className="h-12 w-full lg:w-56 flex justify-center items-center gap-x-2 font-semibold cursor-pointer"
              >
                <LogOut />
                Log Out
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileTab;