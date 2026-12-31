import React, { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";
import { useSelector } from "react-redux";
import Host from "../components/Host";
import ProfileTab from "../components/ProfileTab";
import { toast } from "react-toastify";
import AIFeature from "../components/AIFeature";

const Apply = () => {
  const { id } = useParams();
  const location = useLocation();
  const { mode } = location.state;
  const profileData = useSelector((state) => state.profileData.value);
  const hostSwitch = useSelector((state) => state.hostSwitch.value);
  const profileTab = useSelector((state) => state.profileTab.value);
  const button = useSelector((state) => state.button.value);
  const [join, setJoin] = useState("");
  const [joinValidity, setJoinValidity] = useState(true);
  const [hire, setHire] = useState("");
  const [hireValidity, setHireValidity] = useState(true);
  const VITE_BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
  const navigate = useNavigate();

  const isDimmed = hostSwitch == "on" || button == "on";

  const submitHandler = async (event) => {
    try {
      event.preventDefault();
      if (join == "") {
        setJoinValidity(false);
        toast.error("Please Fill Joining Details");
        return;
      } else if (hire == "" || hire.length < 50) {
        setHireValidity(false);
        toast.error("Keep why should we hire you atleast of 50 characters");
        return;
      }

      const applicantData = {
        mode,
        firstName: profileData.payload.firstName,
        lastName: profileData.payload.lastName,
        mobileNumber: profileData.payload.mobileNumber,
        email: profileData.payload.email,
        cgpa: profileData.payload.cgpa,
        resume: profileData.payload.resume,
        applicantId: profileData.payload._id,
        join: join,
        hire: hire,
      };

      const response = await fetch(`${VITE_BACKEND_URL}/apply/${id}`, {
        credentials: "include",
        method: "POST",
        body: JSON.stringify(applicantData),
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
        toast.success(`Hooray 🎉! Your Application is Sent for the ${mode}.`);
        navigate("/");
        return;
      }
      toast.error(`Your Application is not sent for the ${mode}.`);
    } catch (error) {
      console.log(error);
      toast.error("Internal Server Error");
    }
  };

  return (
    <div
      className="min-h-screen h-fit w-full overflow-x-hidden text-white"
      style={{ backgroundColor: "rgb(25,25,25)" }}
    >
      <Navbar />
      {hostSwitch == "on" && <Host />}
      {button == "on" && <AIFeature />}
      {profileTab && <ProfileTab />}

      <div
        className={`${
          isDimmed ? "opacity-25 pointer-events-none" : "opacity-100"
        } transition-opacity z-10 px-4 sm:px-6 lg:px-0 py-6 lg:py-10`}
      >
        <h1 className="font-bold text-3xl sm:text-4xl lg:text-6xl text-blue-600 text-center">
          Please Fill in the Details
        </h1>
        <p className="font-semibold text-base lg:text-lg text-gray-200 text-center mb-5">
          Please Fill the details to apply for this specific job
        </p>
        <div className="flex justify-center items-center">
          <div className="w-full max-w-300 lg:w-300 p-5 sm:p-8 lg:p-10 bg-[rgb(21,21,21)] rounded-4xl flex flex-col-reverse lg:flex-row gap-6 lg:gap-0 justify-around items-center lg:items-start">
            <form action="" className="w-full lg:w-auto">
              <div className="w-full lg:w-100">
                <label htmlFor="firstName" className="font-semibold">
                  First Name
                </label>
                <input
                  type="text"
                  name="firstName"
                  id="firstName"
                  value={profileData.payload.firstName}
                  readOnly
                  placeholder="Please Enter First Name"
                  className="outline-0 w-full lg:w-100 border-2 border-blue-600 rounded-xl p-2 my-2 placeholder:text-sm opacity-40"
                />
              </div>
              <div className="w-full lg:w-100">
                <label htmlFor="lastName" className="font-semibold">
                  Last Name
                </label>
                <input
                  type="text"
                  name="lastName"
                  id="lastName"
                  value={profileData.payload.lastName}
                  readOnly
                  placeholder="Please Enter Last Name"
                  className="outline-0 w-full lg:w-100 border-2 border-blue-600 rounded-xl p-2 my-2 placeholder:text-sm opacity-40"
                />
              </div>
              <div className="w-full lg:w-100">
                <label htmlFor="email" className="font-semibold">
                  Email ID
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  value={profileData.payload.email}
                  readOnly
                  placeholder="Please Enter Email ID"
                  className="outline-0 w-full lg:w-100 border-2 border-blue-600 rounded-xl p-2 my-2 placeholder:text-sm opacity-40"
                />
              </div>
              <div className="w-full lg:w-100">
                <label htmlFor="cgpa" className="font-semibold">
                  CGPA
                </label>
                <input
                  type="cgpa"
                  name="cgpa"
                  id="cgpa"
                  value={profileData.payload.cgpa}
                  readOnly
                  placeholder="Please Enter CGPA"
                  className="outline-0 w-full lg:w-100 border-2 border-blue-600 rounded-xl p-2 my-2 placeholder:text-sm opacity-40"
                />
              </div>
              <div className="w-full lg:w-100">
                <label htmlFor="contact" className="font-semibold">
                  Contact Number
                </label>
                <input
                  type="text"
                  name="contact"
                  id="contact"
                  value={profileData.payload.mobileNumber}
                  readOnly
                  placeholder="Please Enter Contact Number"
                  className="outline-0 w-full lg:w-100 border-2 border-blue-600 rounded-xl p-2 mt-2 mb-5 placeholder:text-sm opacity-40"
                />
              </div>

              <div className="w-full lg:w-100">
                <h1 htmlFor="resume" className="font-semibold mb-2">
                  Resume
                </h1>
                <input
                  type="file"
                  name="resume"
                  id="resume"
                  className="hidden"
                />
                <label
                  htmlFor="resume"
                  className="w-full lg:w-100 flex justify-center items-center bg-blue-600 rounded-xl p-2 font-semibold mb-5 opacity-40"
                >
                  Resume
                </label>
              </div>

              <div className="w-full lg:w-100">
                <label htmlFor="joinDays" className="font-semibold">
                  When will you be ready to join ?
                </label>
                <select
                  id="joinDays"
                  className={
                    joinValidity
                      ? "border-2 border-blue-600 outline-0 rounded-xl w-full lg:w-100 p-2 mb-5 font-semibold text-white mt-2"
                      : "border-2 border-red-600 outline-0 rounded-xl w-full lg:w-100 p-2 mb-5 font-semibold text-white mt-2"
                  }
                  onChange={(event) => {
                    setJoin(event.target.value);
                    setJoinValidity(true);
                  }}
                >
                  <option
                    value=""
                    className="text-blue-600 font-semibold bg-[rgb(25,25,25)]"
                  >
                    Please Select Option
                  </option>
                  <option
                    value="immediately"
                    className="text-blue-600 font-semibold bg-[rgb(25,25,25)]"
                  >
                    Immediately
                  </option>
                  <option
                    value="lessThan15Days"
                    className="text-blue-600 font-semibold bg-[rgb(25,25,25)]"
                  >
                    Less than 15 days
                  </option>
                  <option
                    value="lessThan30Days"
                    className="text-blue-600 font-semibold bg-[rgb(25,25,25)]"
                  >
                    Less than 30 days
                  </option>
                </select>
              </div>
              <div className="w-full lg:w-100">
                <label className="font-semibold">
                  Why should we hire you ?
                </label>
                <textarea
                  rows="10"
                  cols="60"
                  className={
                    hireValidity
                      ? "w-full lg:w-auto border-2 border-blue-600 rounded-xl mt-2 p-2 outline-0 placeholder:font-semibold"
                      : "w-full lg:w-auto border-2 border-red-600 rounded-xl mt-2 p-2 outline-0 placeholder:font-semibold"
                  }
                  placeholder="Please Write your answer"
                  onChange={(event) => {
                    setHire(event.target.value);
                    setHireValidity(true);
                  }}
                ></textarea>
              </div>
              <div className="flex justify-center items-center my-5">
                <button
                  onClick={submitHandler}
                  className="h-11 lg:h-10 w-full max-w-40 lg:w-40 flex justify-center items-center bg-blue-600 rounded-2xl font-semibold cursor-pointer"
                >
                  Submit
                </button>
              </div>
            </form>
            <img
              src="../public/target_icon.png"
              alt=""
              className="h-32 sm:h-48 lg:h-100 w-fit max-w-full object-contain"
            />
          </div>
        </div>
      </div>

      <Testimonials />
      <Footer />
    </div>
  );
};

export default Apply;