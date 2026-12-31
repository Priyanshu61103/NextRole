import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";
import { useDispatch, useSelector } from "react-redux";
import { Building2, Edit, LogOutIcon, MapPin, Share2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { setProfileData } from "../utils/redux/slice/profileDataSlice/profileDataSlice";
import ProfileTab from "../components/ProfileTab";
import Host from "../components/Host";
import { toast } from "react-toastify";
import AIFeature from "../components/AIFeature";

const RecruiterProfilePage = () => {
  const profileData = useSelector((state) => state.profileData.value);
  const hostSwitch = useSelector((state) => state.hostSwitch.value);
  const button = useSelector((state) => state.button.value);
  const profileTab = useSelector((state) => state.profileTab.value);
  const [arr, setArr] = useState([]);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const VITE_BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

  const isDimmed = hostSwitch == "on" || button == "on";

  const fetchUserData = async () => {
    try {
      const response = await fetch(`${VITE_BACKEND_URL}/fetch-user-data`, {
        method: "POST",
        body: JSON.stringify({
          userName: localStorage.getItem("userName"),
          user: localStorage.getItem("user"),
        }),
        headers: {
          "content-type": "application/json",
        },
        credentials: "include",
      });

      const data = await response.json();
      if (!response.ok) {
        toast.error("Internal Server Error");
        return;
      }
      if (data.success) {
        dispatch(setProfileData(data.result));
        setArr(data.result.targetRoles);
        return;
      }
      toast.error("UserData Not Loaded");
      return;
    } catch (error) {
      console.log(error);
      toast.error("Internal Server Error");
    }
  };

  useEffect(() => {
    if (!profileData || !profileData.payload) fetchUserData();
    else setArr(profileData.payload.targetRoles);
  }, []);

  const logOutHandler = () => {
    localStorage.removeItem("userName");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div
      className="h-fit min-h-screen w-full overflow-x-hidden text-white"
      style={{ backgroundColor: "rgb(25,25,25)" }}
    >
      <Navbar />
      {hostSwitch == "on" && <Host />}
      {button == "on" && <AIFeature />}
      {profileTab && <ProfileTab />}

      {profileData && profileData.payload && (
        <div
          className={`${
            isDimmed ? "opacity-25 pointer-events-none" : "opacity-100"
          } transition-opacity z-10 py-6 lg:py-10 px-4 sm:px-6 lg:px-0`}
        >
          <div className="w-full max-w-3xl mx-auto lg:max-w-none lg:mx-0 min-h-fit flex flex-wrap justify-center mt-4 lg:mt-6 lg:mb-20 mb-16">
            <div className="w-full lg:w-auto border-2 border-blue-600 rounded-t-4xl overflow-hidden">
              <img
                src={profileData.payload.coverPhoto}
                alt=""
                className="w-full lg:w-249 h-40 sm:h-60 lg:h-100 object-cover rounded-t-4xl"
              />
            </div>

            <div className="lg:w-250 w-full h-fit border-2 border-blue-600 p-4 sm:p-6 lg:p-10 lg:pt-2 lg:pl-12 rounded-b-4xl">
              <div className="flex flex-wrap h-auto lg:h-40 gap-4 lg:gap-5 items-center justify-center sm:justify-between">
                <div className="flex flex-col sm:flex-row items-center gap-4 lg:gap-x-10 w-full sm:w-auto">
                  <div className="flex h-28 w-28 sm:h-32 sm:w-32 lg:h-40 lg:w-40 shrink-0 rounded-full bg-white gap-x-2 items-center justify-around lg:mb-5 overflow-hidden">
                    <img
                      src={profileData.payload.profilePhoto}
                      alt=""
                      className="rounded-full h-full w-full object-cover"
                    />
                  </div>
                  <div className="text-center sm:text-left min-w-0">
                    <h1 className="lg:text-3xl text-lg text-gray-300 font-semibold break-words">
                      {profileData.payload.firstName}{" "}
                      {profileData.payload.lastName}
                    </h1>
                    <p className="lg:text-lg text-xs font-semibold text-blue-500 mb-3 lg:mb-5 break-all">
                      {profileData.payload.userName}
                    </p>
                    <div className="w-full sm:w-40 flex flex-wrap justify-center sm:justify-start gap-2">
                      <div className="flex items-center gap-x-3 lg:gap-x-5">
                        <div>
                          <button className="border-2 border-gray-300 rounded-lg p-1">
                            <Building2 size={20} />
                          </button>
                        </div>
                        <a href={profileData.payload.companyWebsite}>
                          <div className="text-blue-500 font-semibold">
                            {profileData.payload.companyName}
                          </div>
                        </a>
                      </div>
                      <div className="flex items-center gap-x-3 lg:gap-x-5">
                        <div>
                          <button className="border-2 border-gray-300 rounded-lg p-1">
                            <MapPin size={20} />
                          </button>
                        </div>
                        <button className="text-white font-semibold cursor-pointer">
                          {profileData.payload.companyLocation}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="h-auto lg:h-50 flex flex-row sm:flex-col items-center gap-3 sm:gap-0 justify-around w-full sm:w-auto">
                  <div className="flex gap-x-2">
                    <button className="border-2 border-gray-300 p-1 rounded-lg cursor-pointer">
                      <Share2 />
                    </button>
                    <button
                      onClick={logOutHandler}
                      className="border-2 border-gray-300 p-1 rounded-lg cursor-pointer"
                    >
                      <LogOutIcon />
                    </button>
                  </div>
                  <Link to="/recruiter-edit-profile">
                    <button className="flex gap-x-2 bg-blue-500 p-2 rounded-3xl relative lg:right-6 cursor-pointer whitespace-nowrap">
                      <Edit />
                      <h1 className="font-semibold">Edit Profile</h1>
                    </button>
                  </Link>
                </div>
              </div>

              <div>
                <div className="h-0.5 lg:w-220 w-full mt-10 bg-blue-500"></div>
                <div className="m-5 ml-0">
                  <h1 className="text-xl font-semibold text-gray-300">About</h1>
                  {profileData.payload.summary != "" ? (
                    <p className="text-white mt-5 text-md font-medium">
                      {profileData.payload.summary}
                    </p>
                  ) : (
                    <p className="text-gray-600 mt-5 text-md font-medium flex justify-center">
                      No About Added
                    </p>
                  )}
                </div>
              </div>

              {arr && arr.length > 0 && (
                <div>
                  <div className="h-0.5 lg:w-220 w-full mt-10 bg-blue-500"></div>
                  <div className="mt-5 ml-0">
                    <h1 className="text-xl font-semibold text-gray-300">
                      Target Roles
                    </h1>
                    <div className="mt-5 lg:w-235 w-full flex gap-x-5 gap-y-2 flex-wrap">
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
            </div>
          </div>
        </div>
      )}

      <Testimonials />
      <Footer />
    </div>
  );
};

export default RecruiterProfilePage;