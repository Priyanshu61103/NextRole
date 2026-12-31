import React from "react";
import { useSelector } from "react-redux";

const Footer = () => {
  const hostSwitch = useSelector((state) => state.hostSwitch.value);
  const button = useSelector((state) => state.button.value);
  const isOverlayOpen = hostSwitch === "on" || button === "on";

  return (
    <div
      className={`z-20 w-full py-10 lg:py-14 px-4 sm:px-6 lg:px-12 transition-opacity ${
        isOverlayOpen ? "opacity-25 pointer-events-none" : "opacity-100"
      }`}
      style={{ backgroundColor: "rgb(20, 20, 20)" }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:flex lg:flex-row lg:items-start lg:justify-between gap-8 lg:gap-10">
        {/* Brand */}
        <div className="w-full lg:max-w-xs flex flex-col items-start">
          <img
            src="../logo_darkmode.png"
            alt="NextRole Logo"
            className="h-28 sm:h-32 lg:h-36 w-auto object-contain -ml-2"
          />
          <p className="text-base lg:text-lg text-gray-300 mt-2 leading-relaxed">
            Unlock your career with personalized upskilling and career guidance.
          </p>
        </div>

        <div className="hidden lg:block w-0.5 self-stretch bg-gray-300 opacity-25"></div>

        {/* Quick Links */}
        <div className="lg:pt-6">
          <h1 className="text-2xl lg:text-3xl text-blue-500 font-semibold underline underline-offset-4">
            Quick Links
          </h1>
          <ul className="text-gray-300 mt-4 lg:mt-8 space-y-3 lg:space-y-4">
            <li>1. Home</li>
            <li>2. Jobs</li>
            <li>3. Internships</li>
            <li>4. About</li>
            <li>5. AI Mock Interview</li>
          </ul>
        </div>

        <div className="hidden lg:block w-0.5 self-stretch bg-gray-300 opacity-25"></div>

        {/* Connect */}
        <div className="lg:pt-6">
          <h1 className="text-2xl lg:text-3xl text-blue-500 font-semibold underline underline-offset-4">
            Connect
          </h1>
          <div className="flex gap-x-4 lg:gap-x-5 mt-4 lg:mt-8">
            <button className="h-10 w-10 rounded-full border-2 border-blue-500 flex justify-center items-center hover:bg-blue-500/15 transition-colors cursor-pointer">
              <img src="../google.png" alt="Google" />
            </button>
            <button className="h-10 w-10 rounded-full border-2 border-blue-500 flex justify-center items-center hover:bg-blue-500/15 transition-colors cursor-pointer">
              <img src="../instagram.png" alt="Instagram" />
            </button>
            <button className="h-10 w-10 rounded-full border-2 border-blue-500 flex justify-center items-center hover:bg-blue-500/15 transition-colors cursor-pointer">
              <img src="../x_icon.png" alt="X" />
            </button>
            <button className="h-10 w-10 rounded-full border-2 border-blue-500 flex justify-center items-center hover:bg-blue-500/15 transition-colors cursor-pointer">
              <img src="../facebook-icon.png" alt="Facebook" />
            </button>
          </div>
        </div>

        <div className="hidden lg:block w-0.5 self-stretch bg-gray-300 opacity-25"></div>

        {/* Contact */}
        <div className="lg:pt-6">
          <h1 className="text-2xl lg:text-3xl text-blue-500 font-semibold underline underline-offset-4">
            Contact
          </h1>
          <div className="text-sm lg:text-base text-gray-300 mt-4 lg:mt-8 space-y-2 break-words">
            <p>Email : nextrole123@gmail.com</p>
            <p>Phone No : +91 123456789</p>
            <p>Address : 123 Tech Lane , Innovation City</p>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="max-w-7xl mx-auto">
        <div className="h-0.5 w-full rounded-xl bg-blue-500 mt-10 mb-6"></div>

        {/* Bottom bar */}
        <div className="text-sm lg:text-base text-gray-300 flex flex-col sm:flex-row gap-3 sm:gap-0 justify-between items-center text-center">
          <h1>© 2026 NextRole. All Rights Reserved</h1>
          <div className="flex gap-6 sm:gap-8">
            <h1>Privacy Policy</h1>
            <h1>Terms of Service</h1>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;