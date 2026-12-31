import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";
import { useSelector } from "react-redux";
import Host from "../components/Host";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import ProfileTab from "../components/ProfileTab";
import AIFeature from "../components/AIFeature";

const Jobs2 = () => {
  const hostSwitch = useSelector((state) => state.hostSwitch.value);
  const button = useSelector((state) => state.button.value);
  const profileTab = useSelector((state) => state.profileTab.value);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [eligibility, setEligibility] = useState("");
  const [skills, setSkills] = useState("");
  const [about, setAbout] = useState("");
  const [numberOfOpenings, setNumberOfOpenings] = useState("");
  const [location, setLocation] = useState("");
  const [stipend, setStipend] = useState("");
  const [modeOfInternship, setModeOfInternship] = useState("");
  const [duration, setDuration] = useState("");
  const [applyBy, setApplyBy] = useState("");
  const [startDate, setStartDate] = useState("");
  const [company, setCompany] = useState("");
  const [domain, setDomain] = useState("");
  const [imageFile, setImageFile] = useState("");
  const navigate = useNavigate();
  const VITE_BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

  const isDimmed = hostSwitch == "on" || button == "on";

  const submitHandler = async (event) => {
    try {
      event.preventDefault();
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("eligibility", eligibility);
      formData.append("skills", skills);
      formData.append("about", about);
      formData.append("numberOfOpenings", numberOfOpenings);
      formData.append("location", location);
      formData.append("stipend", stipend);
      formData.append("modeOfInternship", modeOfInternship);
      formData.append("duration", duration);
      formData.append("applyBy", applyBy);
      formData.append("startDate", startDate);
      formData.append("company", company);
      formData.append("domain", domain);
      formData.append("imageFile", imageFile);
      formData.append("userName", localStorage.getItem("userName"));
      console.log(Object.fromEntries(formData));
      const response = await fetch(
        `${VITE_BACKEND_URL}/add-internship-posting`,
        {
          method: "POST",
          body: formData,
          credentials: "include",
        }
      );

      if (!response.ok) {
        toast.error("Internal Server Error");
        return;
      }

      const data = await response.json();
      if (data.success) {
        toast.success("Internship Posting Posted Successfully");
        navigate("/home");
        return;
      }
      toast.error("Internship Not Posted");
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
        } transition-opacity z-10 py-6 lg:py-10`}
      >
        <h1 className="text-blue-400 font-semibold text-2xl sm:text-3xl lg:text-4xl px-4 sm:px-6 lg:px-0 lg:ml-15">
          Host a Internship
        </h1>
        <p className="text-gray-200 text-sm mt-1 px-4 sm:px-6 lg:px-0 lg:ml-15">
          Hire people who will make your Company Grow
        </p>
        <div className="px-4 sm:px-6 lg:px-0 lg:ml-15 mt-6 lg:mt-10 z-20">
          <form
            className="flex flex-col lg:flex-row gap-y-6 lg:gap-y-10 flex-wrap"
            onSubmit={submitHandler}
          >
            <div>
              <label htmlFor="company" className="text-md font-semibold mr-5">
                Company Name
              </label>
              <input
                type="text"
                value={company}
                name="company"
                id="company"
                onChange={(event) => setCompany(event.target.value)}
                className="border-2 border-blue-400 rounded-xl mt-2 outline-0 p-4 w-full lg:w-310"
              />
            </div>

            <div>
              <label htmlFor="title" className="text-md font-semibold mr-5">
                Title of Internship
              </label>
              <input
                type="text"
                value={title}
                name="title"
                id="title"
                onChange={(event) => setTitle(event.target.value)}
                className="border-2 border-blue-400 rounded-xl mt-2 outline-0 p-4 w-full lg:w-310"
              />
            </div>

            <div>
              <div className="text-md font-semibold mr-5 mb-5">
                Company Logo{" "}
              </div>
              <label
                htmlFor="imageFile"
                className="h-10 w-full max-w-100 lg:w-100 flex justify-center items-center p-2 bg-blue-400 font-bold text-black rounded-xl cursor-pointer"
              >
                Select File
              </label>
              <input
                type="file"
                name="imageFile"
                id="imageFile"
                onChange={(event) => setImageFile(event.target.files[0])}
                className="hidden"
              />
            </div>

            <div>
              <label htmlFor="domain" className="text-md font-semibold mr-5">
                Internship Domain
              </label>
              <input
                type="text"
                value={domain}
                name="domain"
                id="domain"
                onChange={(event) => setDomain(event.target.value)}
                className="border-2 border-blue-400 rounded-xl mt-2 outline-0 p-4 w-full lg:w-310"
              />
            </div>

            <div>
              <label
                htmlFor="modeOfInternship"
                className="text-md font-semibold mr-5"
              >
                Mode Of Internship
              </label>
              <input
                type="text"
                value={modeOfInternship}
                name="modeOfInternship"
                id="modeOfInternship"
                onChange={(event) => setModeOfInternship(event.target.value)}
                className="border-2 border-blue-400 rounded-xl mt-2 outline-0 p-4 w-full lg:w-310"
              />
            </div>

            <div>
              <label htmlFor="location" className="text-md font-semibold mr-5">
                Location
              </label>
              <input
                type="text"
                value={location}
                name="location"
                id="location"
                onChange={(event) => setLocation(event.target.value)}
                className="border-2 border-blue-400 rounded-xl mt-2 outline-0 p-4 w-full lg:w-310"
              />
            </div>

            <div>
              <label htmlFor="startDate" className="text-md font-semibold mr-5">
                Start Date
              </label>
              <input
                type="text"
                value={startDate}
                name="startDate"
                id="startDate"
                onChange={(event) => setStartDate(event.target.value)}
                className="border-2 border-blue-400 rounded-xl mt-2 outline-0 p-4 w-full lg:w-310"
              />
            </div>

            <div>
              <label htmlFor="stipend" className="text-md font-semibold mr-5">
                Stipend
              </label>
              <input
                type="text"
                value={stipend}
                name="stipend"
                id="stipend"
                onChange={(event) => setStipend(event.target.value)}
                className="border-2 border-blue-400 rounded-xl mt-2 outline-0 p-4 w-full lg:w-310"
              />
            </div>

            <div>
              <label htmlFor="duration" className="text-md font-semibold mr-5">
                Duration
              </label>
              <input
                type="text"
                value={duration}
                name="duration"
                id="duration"
                onChange={(event) => setDuration(event.target.value)}
                className="border-2 border-blue-400 rounded-xl mt-2 outline-0 p-4 w-full lg:w-310"
              />
            </div>

            <div>
              <label htmlFor="applyBy" className="text-md font-semibold mr-5">
                Apply By
              </label>
              <input
                type="text"
                value={applyBy}
                name="applyBy"
                id="applyBy"
                onChange={(event) => setApplyBy(event.target.value)}
                className="border-2 border-blue-400 rounded-xl mt-2 outline-0 p-4 w-full lg:w-310"
              />
            </div>

            <div>
              <label
                htmlFor="description"
                className="text-md font-semibold mr-5"
              >
                Internship Description
              </label>
              <textarea
                value={description}
                name="description"
                id="description"
                rows="10"
                cols="50"
                onChange={(event) => setDescription(event.target.value)}
                className="border-2 border-blue-400 rounded-xl mt-2 outline-0 p-4 w-full lg:w-310"
              />
            </div>

            <div>
              <label
                htmlFor="eligibility"
                className="text-md font-semibold mr-5"
              >
                Eligibility
              </label>
              <textarea
                value={eligibility}
                name="eligibility"
                id="eligibility"
                rows="10"
                cols="50"
                onChange={(event) => setEligibility(event.target.value)}
                className="border-2 border-blue-400 rounded-xl mt-2 outline-0 p-4 w-full lg:w-310"
              />
            </div>

            <div>
              <label htmlFor="skills" className="text-md font-semibold mr-5">
                Skills
              </label>
              <textarea
                value={skills}
                name="skills"
                id="skills"
                rows="10"
                cols="50"
                onChange={(event) => setSkills(event.target.value)}
                className="border-2 border-blue-400 rounded-xl mt-2 outline-0 p-4 w-full lg:w-310"
              />
            </div>

            <div>
              <label htmlFor="about" className="text-md font-semibold mr-5">
                About Company
              </label>
              <textarea
                value={about}
                name="about"
                id="about"
                rows="10"
                cols="50"
                onChange={(event) => setAbout(event.target.value)}
                className="border-2 border-blue-400 rounded-xl mt-2 outline-0 p-4 w-full lg:w-310"
              />
            </div>

            <div>
              <label
                htmlFor="numberOfOpenings"
                className="text-md font-semibold mr-5"
              >
                Number Of Openings
              </label>
              <input
                type="text"
                value={numberOfOpenings}
                name="numberOfOpenings"
                id="numberOfOpenings"
                onChange={(event) => setNumberOfOpenings(event.target.value)}
                className="border-2 border-blue-400 rounded-xl mt-2 outline-0 p-4 w-full lg:w-310"
              />
            </div>

            <div className="w-full lg:w-310 flex justify-center">
              <button
                type="submit"
                className="h-12 w-30 rounded-xl bg-blue-500 text-black font-bold flex justify-center items-center cursor-pointer"
              >
                Host
              </button>
            </div>
          </form>
        </div>
      </div>

      <Testimonials />
      <Footer />
    </div>
  );
};

export default Jobs2;