import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";
import { useDispatch, useSelector } from "react-redux";
import {
  Award,
  CalendarRange,
  DockIcon,
  Edit,
  GraduationCap,
  LogOutIcon,
  Share2,
  University,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { setProfileData } from "../utils/redux/slice/profileDataSlice/profileDataSlice";
import ProfileTab from "../components/ProfileTab";
import Host from "../components/Host";
import { toast } from "react-toastify";
import AIFeature from "../components/AIFeature";

const StudentProfilePage = () => {
  const profileData = useSelector((state) => state.profileData.value);
  const location = useLocation();
  let id;
  if (location.state) id = location.state.id;
  const hostSwitch = useSelector((state) => state.hostSwitch.value);
  const button = useSelector((state) => state.button.value);
  const profileTab = useSelector((state) => state.profileTab.value);
  const VITE_BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
  const [arr, setArr] = useState([]);
  const [profile, setProfile] = useState(profileData?.payload ?? null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const isDimmed = hostSwitch == "on" || button == "on";

  const projectArray = [];
  const workExperienceArray = [];
  if (
    profile &&
    !(profile == profileData?.payload && localStorage.getItem("user") == "recruiter")
  ) {
    const projects = Array.isArray(profile.projects) ? profile.projects : [];
    const workExperience = Array.isArray(profile.workExperience)
      ? profile.workExperience
      : [];
    for (let i = 0; i < projects.length; i++) {
      const projectObj = {};
      const projectArr = String(projects[i]).split("=");
      projectObj.title = projectArr[1];
      projectObj.description = projectArr[3];
      projectArray.push(projectObj);
    }
    for (let i = 0; i < workExperience.length; i++) {
      const workExperienceObj = {};
      const workExperienceArr = String(workExperience[i]).split("=");
      workExperienceObj.title = workExperienceArr[1];
      workExperienceObj.description = workExperienceArr[3];
      workExperienceArray.push(workExperienceObj);
    }
  }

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
        setProfile(data.result);
        setArr(Array.isArray(data.result.skills) ? data.result.skills : []);
        return;
      }
    } catch (error) {
      console.log(error);
      toast.error("Internal Server Error");
    }
  };

  const fetchUserDataById = async () => {
    try {
      const response = await fetch(
        `${VITE_BACKEND_URL}/fetch-user-data-by-id`,
        {
          method: "POST",
          body: JSON.stringify({
            id,
            user: "candidate",
          }),
          headers: {
            "content-type": "application/json",
          },
          credentials: "include",
        }
      );

      const data = await response.json();
      if (!response.ok) {
        toast.error("Internal Server Error");
        return;
      }
      if (data.success) {
        setProfile(data.result);
        setArr(Array.isArray(data.result.skills) ? data.result.skills : []);
        return;
      }
    } catch (error) {
      console.log(error);
      toast.error("Internal Server Error");
    }
  };

  useEffect(() => {
    if (id) {
      fetchUserDataById();
    } else if (!profileData || !profileData.payload) {
      fetchUserData();
    } else {
      setProfile(profileData.payload);
      setArr(
        Array.isArray(profileData.payload.skills)
          ? profileData.payload.skills
          : []
      );
    }
  }, [id]);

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

      {profile && (
        <div
          className={`${
            isDimmed ? "opacity-25 pointer-events-none" : "opacity-100"
          } transition-opacity z-10 py-6 lg:py-10 px-4 sm:px-6 lg:px-0`}
        >
          <div className="w-full max-w-3xl mx-auto lg:max-w-none lg:mx-0 min-h-fit flex flex-wrap justify-center mt-4 lg:mt-6 lg:mb-20 mb-16">
            <div className="w-full lg:w-auto border-2 border-blue-600 rounded-t-4xl overflow-hidden">
              <img
                src={profile.coverPhoto}
                alt=""
                className="w-full lg:w-249 h-40 sm:h-60 lg:h-80 object-cover rounded-t-4xl"
              />
            </div>

            <div className="lg:w-250 w-full h-fit border-2 border-blue-600 p-4 sm:p-6 lg:p-10 lg:pt-2 lg:pl-12 rounded-b-4xl">
              <div className="flex flex-wrap h-auto lg:h-40 gap-4 lg:gap-5 items-center justify-center sm:justify-around">
                <div className="flex h-28 w-28 sm:h-32 sm:w-32 lg:h-40 lg:w-40 shrink-0 rounded-full bg-white gap-x-2 items-center justify-around lg:mb-5 overflow-hidden">
                  <img
                    src={profile.profilePhoto}
                    alt=""
                    className="rounded-full h-full w-full object-cover"
                  />
                </div>
                <div className="w-full sm:w-auto flex-1 min-w-0 text-center sm:text-left">
                  <h1 className="lg:text-3xl text-lg text-gray-300 font-semibold break-words">
                    {profile.firstName} {profile.lastName}
                  </h1>
                  <p className="lg:text-lg text-xs font-semibold text-blue-500 mb-3 lg:mb-5 break-all">
                    {profile.userName}
                  </p>
                  <div className="w-full lg:w-140 flex flex-wrap justify-center sm:justify-start gap-2">
                    <div className="flex items-center gap-x-3 lg:gap-x-5">
                      <div>
                        <button
                          type="button"
                          className="border-2 border-gray-300 rounded-lg p-1"
                        >
                          <University size={20} />
                        </button>
                      </div>
                      <div className="font-semibold text-sm sm:text-base">
                        {profile.collegeName}
                      </div>
                    </div>
                    <div className="flex items-center gap-x-3 lg:gap-x-5">
                      <div>
                        <button
                          type="button"
                          className="border-2 border-gray-300 rounded-lg p-1"
                        >
                          <DockIcon size={20} />
                        </button>
                      </div>
                      <a href={profile.resume}>
                        <button
                          type="button"
                          className="text-blue-400 font-semibold cursor-pointer"
                        >
                          Resume
                        </button>
                      </a>
                    </div>
                  </div>
                </div>
                <div className="h-auto lg:h-50 flex flex-row sm:flex-col items-center gap-3 sm:gap-0 justify-around w-full sm:w-auto">
                  <div className="flex gap-x-2">
                    <button
                      type="button"
                      className="border-2 border-gray-300 p-1 rounded-lg cursor-pointer"
                    >
                      <Share2 />
                    </button>
                    <button
                      type="button"
                      onClick={logOutHandler}
                      className="border-2 border-gray-300 p-1 rounded-lg cursor-pointer"
                    >
                      <LogOutIcon />
                    </button>
                  </div>
                  <Link to="/candidate-edit-profile">
                    <button
                      type="button"
                      className="flex gap-x-2 bg-blue-500 p-2 rounded-3xl relative lg:right-6 cursor-pointer whitespace-nowrap"
                    >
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
                  <p className="text-white mt-5 text-md font-medium">
                    {profile.summary}
                  </p>
                </div>
              </div>

              <div>
                <div className="h-0.5 lg:w-220 w-full mt-10 bg-blue-500"></div>
                <div className="m-5 ml-0">
                  <h1 className="text-xl font-semibold text-gray-300">
                    Resume
                  </h1>
                  <a href={profile.resume}>
                    <button
                      type="button"
                      className="flex justify-center items-center gap-x-2 border-2 border-blue-600 rounded-2xl p-2 mt-4"
                    >
                      <span className="border-2 border-gray-300 rounded-lg inline-flex">
                        <img src="../pdfIcon.png" alt="" className="h-7 w-7" />
                      </span>
                      {profile.firstName} {profile.lastName} Resume
                    </button>
                  </a>
                </div>
              </div>

              {arr && arr.length > 0 && (
                <div>
                  <div className="h-0.5 lg:w-220 w-full mt-10 bg-blue-500"></div>
                  <div className="mt-5 ml-0">
                    <h1 className="text-xl font-semibold text-gray-300">
                      Skills
                    </h1>
                    <div className="mt-5 lg:w-235 w-full flex gap-x-5 gap-y-2 flex-wrap">
                      {arr.map((data, index) => (
                        <div key={index}>
                          <button
                            type="button"
                            className="min-h-10 min-w-30 rounded-full border-2 text-gray-300 border-blue-400 font-semibold p-2"
                          >
                            {data}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div>
                <div className="h-0.5 lg:w-220 w-full mt-10 bg-blue-500"></div>
                <div className="mt-5 ml-0">
                  <h1 className="text-xl font-semibold text-gray-300">
                    Education
                  </h1>
                  <div className="flex gap-x-7 items-center">
                    <div>
                      <button
                        type="button"
                        className="border-2 border-gray-300 rounded-lg p-1 lg:relative lg:top-3"
                      >
                        <University size={45} />
                      </button>
                    </div>
                    <div className="mt-5 lg:w-235 w-full flex gap-x-5 gap-y-2 flex-wrap">
                      <div>
                        <div className="font-semibold text-white">
                          {profile.collegeName}
                        </div>
                        <div className="text-sm text-blue-400 mt-1">
                          <div className="flex gap-x-2">
                            <GraduationCap color={"gray"} />
                            <h1>
                              Graduation-{profile.course}-
                              {profile.specialization}
                            </h1>
                          </div>
                          <div className="flex gap-x-4">
                            <div className="flex gap-x-2">
                              <CalendarRange color={"gray"} />
                              <h1>
                                {profile.startingYear}-{profile.yearOfGraduation}
                              </h1>
                            </div>
                            <div className="flex gap-x-2">
                              <Award color={"gray"} />
                              <h1>CGPA-{profile.cgpa}</h1>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <div className="h-0.5 lg:w-220 w-full mt-10 bg-blue-500"></div>
                <div className="mt-5 ml-0">
                  <h1 className="text-xl font-semibold text-gray-300">
                    Work Experience
                  </h1>
                  {workExperienceArray.length > 0 ? (
                    workExperienceArray.map((itr, index) => (
                      <div
                        key={index}
                        className="border-2 border-blue-500 rounded-2xl p-2 my-4"
                      >
                        <div className="text-lg font-semibold text-blue-400 underline">
                          {itr.title}
                        </div>
                        <div className="text-sm text-gray-300 mt-4">
                          {itr.description}
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm w-full flex justify-center font-semibold text-gray-400">
                      No Work Experience Added Yet
                    </p>
                  )}
                </div>
              </div>

              <div>
                <div className="h-0.5 lg:w-220 w-full mt-10 bg-blue-500"></div>
                <div className="mt-5 ml-0">
                  <h1 className="text-xl font-semibold text-gray-300">
                    Projects
                  </h1>
                  {projectArray.length > 0 ? (
                    projectArray.map((itr, index) => (
                      <div
                        key={index}
                        className="border-2 border-blue-500 rounded-2xl p-2 my-4"
                      >
                        <div className="text-lg font-semibold text-blue-400 underline">
                          {itr.title}
                        </div>
                        <div className="text-sm text-gray-300 mt-4">
                          {itr.description}
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm w-full flex justify-center font-semibold text-gray-400">
                      No Projects Added Yet
                    </p>
                  )}
                </div>
              </div>

              <div>
                <div className="h-0.5 lg:w-220 w-full mt-10 bg-blue-500"></div>
                <div className="mt-5 ml-0">
                  <h1 className="text-xl font-semibold text-gray-300">
                    Achievements
                  </h1>
                  {profile.achievements &&
                  profile.achievements.length > 0 &&
                  profile.achievements[0].trim() != "" ? (
                    profile.achievements.map((itr, index) => (
                      <div
                        key={index}
                        className="border-2 border-blue-500 rounded-2xl p-4 my-4"
                      >
                        <div className="text-sm text-gray-300">{itr}</div>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm w-full flex justify-center font-semibold text-gray-400">
                      No Achievements Added Yet
                    </p>
                  )}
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

export default StudentProfilePage;