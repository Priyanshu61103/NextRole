import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const testimonialsData = [
  {
    title: "Go-to platform for students and freshers",
    text: "I landed my First Job from NextRole! This app has opportunities for every student and is a must-have for students looking to build their careers.",
    img: "../profile_icon_1.jpg",
    name: "Hari Thakur",
    role: "Software Engineer at Meta",
  },
  {
    title: "Got my dream job at Google!",
    text: "I applied to Google and got the job! It was my dream. I wanted to get into tech but I was from an electrical background. I learned the skills, which came in handy in my interviews. Thanks to NextRole, I was able to explain the concepts and applications well. They helped me with everything.",
    img: "../profile_icon_2.jpg",
    name: "Radha Sharma",
    role: "Data Analyst at Google",
  },
  {
    title: "Turning doubts into success",
    text: "I had no idea how to enter the corporate world, what kind of job would be a good fit for me, or where to even start. NextRole guided me through the entire process, helping me build the right skills and confidence. Thanks to their support and resources, I was able to secure an internship, which eventually led to a job offer from Flipkart.",
    img: "../profile_icon_3.jpg",
    name: "Rohan Wagela",
    role: "Software Developer Intern at Flipkart",
  },
  {
    title: "Got an internship at Flipkart",
    text: "After facing disappointments from campus placement rejections, I turned to NextRole. I learned valuable skills, how to crack interviews, and how to make a strong resume through their guidance. A few months later, I secured a data science internship with Microsoft. It's my first job after graduation. The office is huge, and I love it here!",
    img: "../profile_icon_4.jpg",
    name: "Ben Carter",
    role: "Data Science Intern at Microsoft",
  },
  {
    title: "Good support and doubt solving",
    text: "What stood out for me was the quick resolution of my doubts and queries. NextRole gave me all the support I needed to restart my career - from sharing placement opportunities to interview preparation.",
    img: "../profile_icon_5.jpg",
    name: "Akshay Singh",
    role: "Software Engineer at JP Morgan",
  },
];

const getVisibleCount = (width) => {
  if (width >= 1024) return 3; // Laptop / Desktop
  if (width >= 640) return 2; // Tablet
  return 1; // Phone
};

const Testimonials = () => {
  const [counter3, setCounter3] = useState(0);
  const [visibleCount, setVisibleCount] = useState(() =>
    typeof window !== "undefined" ? getVisibleCount(window.innerWidth) : 3
  );
  const hostSwitch = useSelector((state) => state.hostSwitch.value);
  const button = useSelector((state) => state.button.value);

  useEffect(() => {
    const handleResize = () => {
      setVisibleCount(getVisibleCount(window.innerWidth));
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxStartIndex = Math.max(0, testimonialsData.length - visibleCount);
  useEffect(() => {
    if (counter3 > maxStartIndex) {
      setCounter3(maxStartIndex);
    }
  }, [maxStartIndex, counter3]);

  const visibleTestimonials = testimonialsData.slice(
    counter3,
    counter3 + visibleCount
  );

  const isOverlayOpen = hostSwitch === "on" || button === "on";

  return (
    <div
      className={`z-20 relative px-4 sm:px-6 lg:px-8 overflow-x-hidden transition-opacity ${
        isOverlayOpen ? "opacity-25 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="lg:ml-7">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold mt-10 mb-2 text-gray-300">
          Testimonials
        </h1>
        <p className="text-sm text-gray-300 mb-8">
          Here are the Feedback that makes NextRole exceptional
        </p>
      </div>

      <div className="w-full flex items-center gap-2 sm:gap-4 mb-12 lg:mb-20">
        <button
          disabled={counter3 === 0}
          className="min-h-[44px] min-w-[32px] sm:min-w-[44px] flex items-center justify-center shrink-0 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
          onClick={() => setCounter3((prev) => Math.max(0, prev - 1))}
          aria-label="Previous testimonials"
        >
          <img src="less_than_icon.png" alt="Previous" className="h-5 w-3" />
        </button>

        <div className="flex-1 min-w-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
          {visibleTestimonials.map((item, index) => (
            <div
              key={item.name + (counter3 + index)}
              className="min-h-72 lg:h-90 w-full rounded-xl border-2 border-blue-400 p-5 flex flex-col justify-between"
              style={{ backgroundColor: "rgb(20, 20, 20)" }}
            >
              <div>
                <h1 className="text-blue-400 text-xl font-bold mb-4">
                  {item.title}
                </h1>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {item.text}
                </p>
              </div>

              <div className="mt-6">
                <div className="h-0.5 w-full bg-gray-300 opacity-25 mb-4"></div>
                <div className="flex gap-x-4 justify-center items-center">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="h-14 w-14 rounded-full shrink-0 object-cover"
                  />
                  <div className="text-blue-400 min-w-0">
                    <h1 className="text-md font-bold truncate">{item.name}</h1>
                    <p className="text-sm truncate">{item.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          disabled={counter3 >= maxStartIndex}
          className="min-h-[44px] min-w-[32px] sm:min-w-[44px] flex items-center justify-center shrink-0 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
          onClick={() =>
            setCounter3((prev) => Math.min(maxStartIndex, prev + 1))
          }
          aria-label="Next testimonials"
        >
          <img src="more_than_icon.png" alt="Next" className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};

export default Testimonials;