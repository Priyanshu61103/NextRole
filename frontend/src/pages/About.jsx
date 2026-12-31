import React from "react";
import Navbar from "../components/Navbar.jsx";
import { useSelector } from "react-redux";
import Testimonials from "../components/Testimonials.jsx";
import Footer from "../components/Footer.jsx";
import Host from "../components/Host.jsx";
import ProfileTab from "../components/ProfileTab.jsx";
import AIFeature from "../components/AIFeature.jsx";

const About = () => {
  const hostSwitch = useSelector((state) => state.hostSwitch.value);
  const button = useSelector((state) => state.button.value);
  const profileTab = useSelector((state) => state.profileTab.value);
  const isDimmed = hostSwitch == "on" || button == "on";

  const titleAndDescription = [
    {
      title: "Jobs & Internship search",
      description:
        "A comprehensive database of opportunities from various industries.",
    },
    {
      title: "AI Mock Interview",
      description:
        "Practice your interview skills with our AI-powered tool, which provides instant feedback.",
    },
    {
      title: "Resume Analysis",
      description:
        "Get an in-depth analysis of your resume with actionable insights to improve it.",
    },
    {
      title: "Measurable results",
      description:
        "Our resume scanner checks your work history section for measurable accomplishments that demonstrate impressive achievements in past roles.",
    },
    {
      title: "Candidate Management",
      description:
        "A comprehensive database of opportunities from various industries.",
    },
  ];

  return (
    <div
      style={{ backgroundColor: "rgb(25,25,25)" }}
      className="min-w-full w-full overflow-x-hidden h-fit min-h-screen"
    >
      <Navbar />
      {hostSwitch == "on" && <Host />}
      {button == "on" && <AIFeature />}
      {profileTab && <ProfileTab />}

      <div className="min-w-full flex flex-col gap-y-16 lg:gap-y-[120px] pt-6 lg:pt-16">
        {/* Hero Section */}
        <div
          className={`${
            isDimmed ? "opacity-25" : "opacity-100"
          } transition-opacity z-10 mx-auto w-full lg:w-auto px-4 lg:px-0 flex flex-col-reverse md:flex-row md:justify-between md:items-center gap-8 md:gap-10`}
        >
          <div className="text-blue-500 mx-0 sm:mx-4 lg:mx-8 md:min-w-[40%] flex flex-col font-medium gap-y-4 lg:gap-y-6">
            <h2 className="text-2xl sm:text-4xl">About Us</h2>
            <h1 className="text-3xl text-gray-300 sm:text-4xl md:text-5xl leading-tight">
              Where Talent <br className="hidden sm:block" />
              Meets Opportunities
            </h1>
          </div>
          <div className="h-auto lg:h-100 w-full lg:w-auto rounded-3xl bg-blue-500 lg:ml-20 overflow-hidden lg:overflow-visible">
            <div className="hidden lg:block h-90 w-10 rounded-t-3xl bg-blue-500 z-10 relative left-120"></div>
            <div className="hidden lg:block h-10 w-120 rounded-b-3xl bg-blue-500 z-10 relative bottom-5 left-10"></div>
            <div className="h-auto lg:h-100 w-full lg:w-140 rounded-3xl z-20 relative lg:bottom-115 lg:right-20">
              <img
                className="rounded-3xl w-full h-56 sm:h-72 md:h-full object-cover"
                src="/internship.png"
                alt="Internship"
              />
            </div>
          </div>
        </div>

        {/* Mission & Features */}
        <div
          className={`${
            isDimmed ? "opacity-25" : "opacity-100"
          } transition-opacity`}
        >
          <div className="w-full px-4 sm:px-6 lg:px-0 lg:w-[80%] flex flex-col lg:flex-row gap-8 lg:gap-0 justify-evenly items-center mx-auto">
            <div className="w-full lg:w-[50%] min-h-64 h-auto lg:h-[600px] p-6 lg:p-0 rounded-2xl border-t-blue-500 border-r-blue-400 border-b-blue-400 border-b-[8px] border-2 border-l-[8px] border-l-blue-400 flex flex-col justify-center items-center">
              <h1 className="text-3xl sm:text-4xl lg:text-[3rem] text-center text-blue-500">
                With NextRole, <br />
                <div className="-skew-x-12 text-gray-300">
                  Achieve the best you deserve
                </div>
              </h1>
            </div>
            <div className="w-full lg:w-[50%] bg-transparent flex justify-between items-center">
              <section className="mx-auto w-full sm:w-[90%] max-w-4xl py-4 sm:py-8 md:py-15 flex flex-col items-center text-gray-300">
                <div className="w-36 h-36 sm:w-56 sm:h-56 md:w-72 md:h-72">
                  <img
                    src="/logo_darkmode.png"
                    alt="NextRole logo"
                    className="w-full h-full object-contain"
                  />
                </div>

                <p className="mt-3 sm:mt-4 text-center leading-relaxed text-base sm:text-lg md:text-[1.4rem] max-w-prose relative lg:bottom-20 lg:left-10">
                  NextRole is an all-in-one platform designed to bridge the gap
                  between job seekers and recruiters. Our platform offers a suite
                  of tools to help navigate the career journey, from finding the
                  perfect opportunity to acing the interview. For recruiters,
                  NextRole provides a streamlined solution for posting jobs and
                  internships, connecting with top-tier talent efficiently.
                </p>
              </section>
            </div>
          </div>

          <div className="w-full mx-auto flex flex-col gap-y-3 mt-10 lg:mt-0">
            <h1 className="text-blue-500 font-medium text-2xl sm:text-3xl lg:text-4xl text-center mb-6 lg:mb-10 px-4">
              Key Features of our Platform
            </h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-blue-100 gap-4 sm:gap-6 lg:gap-8 p-4 sm:p-6 lg:p-10">
              {titleAndDescription.map((item) => (
                <div
                  key={item.title}
                  className="border-2 border-blue-400 rounded-xl"
                  style={{ backgroundColor: "rgb(25,25,25)" }}
                >
                  <Card title={item.title} description={item.description} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Testimonials & Footer */}
        <div>
          <Testimonials />
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default About;

const Card = ({ title, description }) => {
  return (
    <div className="w-full max-w-md sm:max-w-lg md:max-w-xl mx-auto rounded-lg border-1 border-white/10 backdrop-blur-sm p-5 sm:p-6 shadow-sm hover:shadow-md transition-shadow">
      <h1 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-50 leading-snug line-clamp-2">
        {title}
      </h1>
      <p className="mt-2 text-sm sm:text-base md:text-[1.05rem] text-blue-500 leading-relaxed line-clamp-3">
        {description}
      </p>
    </div>
  );
};