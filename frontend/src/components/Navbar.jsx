import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { Menu, X } from "lucide-react";
import { setHostSwitch } from "../utils/redux/slice/hostSlice/hostSlice";
import { setButton } from "../utils/redux/slice/buttonSlice/buttonSlice";
import ProfileTab from "./ProfileTab";
import { setProfileTab } from "../utils/redux/slice/profileTabSlice/profileTabSlice";
const Navbar = () => {
  const profileData = useSelector((state)=>state.profileData.value);
  const hostSwitch = useSelector((state) => state.hostSwitch.value);
  const button = useSelector((state) => state.button.value);
  const profileTab = useSelector((state)=>state.profileTab.value);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const dispatch = useDispatch();
  return (
    <div className={hostSwitch == "on" ? "opacity-25" : "opacity-100"}>
      {/* Mobile & Tablet Compact Top Bar */}
      <div
        className="lg:hidden h-16 sm:h-18 w-full flex justify-between items-center px-4 sm:px-6 mb-4 border-b border-blue-500/20"
        style={{ backgroundColor: "rgb(12, 12, 12)" }}
      >
        <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="shrink-0">
          <img src="../logo_darkmode.png" alt="" className="w-fit h-14 sm:h-16 object-contain" />
        </Link>
        <button
          onClick={() => setIsMobileMenuOpen(true)}
          aria-label="Open menu"
          className="h-11 w-11 flex items-center justify-center rounded-xl text-white border border-blue-400/40 hover:bg-blue-400/15 transition-colors cursor-pointer"
        >
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile & Tablet Backdrop Overlay */}
      {isMobileMenuOpen && (
        <div
          onClick={() => setIsMobileMenuOpen(false)}
          className="lg:hidden fixed inset-0 bg-black/60 z-40 transition-opacity"
        />
      )}

      {/* Mobile & Tablet Slide-Out Sidebar Drawer */}
      <div
        className={`lg:hidden fixed top-0 right-0 h-full w-64 sm:w-72 z-50 border-l border-blue-500/30 p-5 flex flex-col gap-5 overflow-y-auto transform transition-transform duration-300 ease-in-out ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        style={{ backgroundColor: "rgb(12, 12, 12)" }}
      >
        <div className="flex justify-between items-center border-b border-gray-800 pb-4">
          <img src="../logo_darkmode.png" alt="" className="h-12 w-fit object-contain" />
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            aria-label="Close menu"
            className="h-10 w-10 flex items-center justify-center rounded-xl text-gray-300 hover:text-white hover:bg-blue-400/15 transition-colors cursor-pointer"
          >
            <X size={22} />
          </button>
        </div>

        
        {/* Primary Nav Links */}
        <div className="flex flex-col gap-1">
          <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="min-h-[44px] px-4 flex items-center rounded-xl bg-transparent text-white font-semibold hover:bg-blue-400 hover:text-black transition-colors">
              <h1>Home</h1>
            </div>
          </Link>
          <Link to="/jobpostings" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="min-h-[44px] px-4 flex items-center rounded-xl bg-transparent text-white font-semibold hover:bg-blue-400 hover:text-black transition-colors">
              <h1>Jobs</h1>
            </div>
          </Link>
          <Link to="/internships" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="min-h-[44px] px-4 flex items-center rounded-xl bg-transparent text-white font-semibold hover:bg-blue-400 hover:text-black transition-colors">
              <h1>Internships</h1>
            </div>
          </Link>
          <Link to="/about" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="min-h-[44px] px-4 flex items-center rounded-xl bg-transparent text-white font-semibold hover:bg-blue-400 hover:text-black transition-colors">
              <h1>About</h1>
            </div>
          </Link>
        </div>

        {/* AI Features Section */}
        <div className="flex flex-col gap-2 border-t border-gray-800 pt-4">
          <p className="text-xs uppercase tracking-wider text-blue-400 font-semibold px-2">
            AI Features
          </p>
          <Link to="/ai-interview" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="min-h-[48px] px-3 py-2 flex items-center gap-3 rounded-xl border border-blue-400/40 text-gray-200 hover:bg-blue-400/10 transition-colors">
              <img src="ailogo2.png" alt="" className="h-8 w-8 shrink-0" />
              <div className="min-w-0 flex-1">
                <h1 className="text-sm font-semibold">AI-Mock Interview</h1>
                <p className="text-xs text-gray-400 truncate">
                  Full-length mock tests
                </p>
              </div>
            </div>
          </Link>
          <Link to="/resume" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="min-h-[48px] px-3 py-2 flex items-center gap-3 rounded-xl border border-blue-400/40 text-gray-200 hover:bg-blue-400/10 transition-colors">
              <img src="ailogo2.png" alt="" className="h-8 w-8 shrink-0" />
              <div className="min-w-0 flex-1">
                <h1 className="text-sm font-semibold">Resume Analysis</h1>
                <p className="text-xs text-gray-400 truncate">
                  Concise Resume Feedback
                </p>
              </div>
            </div>
          </Link>
        </div>

        {/* Role & Auth Actions */}
        <div className="mt-auto flex flex-col gap-3 border-t border-gray-800 pt-4">
          {localStorage.getItem("user") == "recruiter" && (
            <button
              className="min-h-[44px] w-full flex justify-center items-center rounded-xl text-black font-bold gap-x-2 bg-blue-400 cursor-pointer"
              onClick={() => {
                dispatch(setHostSwitch());
                setIsMobileMenuOpen(false);
              }}
            >
              <img src="../plus-icon.png" alt="" className="h-5 w-5" />
              <h1>Host</h1>
            </button>
          )}
          {localStorage.getItem("userName") && (
            <button
              onClick={() => {
                dispatch(setProfileTab());
                setIsMobileMenuOpen(false);
              }}
              className="min-h-[48px] w-full px-3 py-2 flex items-center gap-3 rounded-xl border-2 border-blue-600 text-white font-semibold cursor-pointer"
            >
              <div className="h-9 w-9 shrink-0 rounded-full border-2 border-blue-600 overflow-hidden">
                {profileData && profileData.payload && (
                  <img
                    src={profileData.payload.profilePhoto}
                    alt=""
                    className="rounded-full h-full w-full object-cover"
                  />
                )}
              </div>
              <span className="truncate">{localStorage.getItem("userName")}</span>
            </button>
          )}
          {!localStorage.getItem("userName") && (
            <Link to="/account-type" onClick={() => setIsMobileMenuOpen(false)}>
              <div className="min-h-[44px] font-bold text-white bg-blue-500 p-2 w-full flex justify-center items-center rounded-xl">
                Sign In
              </div>
            </Link>
          )}
        </div>
      </div>

      {/* Desktop Navbar (Unchanged at lg+) */}
      <div
        className="hidden lg:flex h-25 w-full bg-black justify-around items-center mb-5"
      >
        <div>
          <img src="../logo_darkmode.png" alt="" className="w-fit h-35" />
        </div>

        <Link to="/">
          <div className="h-25 w-25 flex justify-center items-center bg-transparent text-white font-semibold hover:bg-blue-400 hover:text-black">
            <h1>Home</h1>
          </div>
        </Link>
        <Link to="/jobpostings">
          <div className="h-25 w-25 flex justify-center items-center bg-transparent text-white font-semibold hover:bg-blue-400 hover:text-black">
            <h1>Jobs</h1>
          </div>
        </Link>
        <Link to="/internships">
          <div className="h-25 w-25 flex justify-center items-center bg-transparent text-white font-semibold hover:bg-blue-400 hover:text-black">
            <h1>Internships</h1>
          </div>
        </Link>
        <Link to="/about">
          <div className="h-25 w-25 flex justify-center items-center bg-transparent text-white font-semibold hover:bg-blue-400 hover:text-black">
            <h1>About</h1>
          </div>
        </Link>
        <div className="flex gap-x-5">
          <div onClick={() => dispatch(setButton())}>
            <button
              className={
                button === "off"
                  ? "h-12 w-35 flex justify-center items-center rounded-xl text-black bg-blue-400 font-bold gap-x-2"
                  : "h-12 w-35 flex justify-center items-center rounded-xl text-black font-bold bg-blue-400 gap-x-2 z-22"
              }
            >
              <img src="../ailogo.png" alt="" className="h-5 w-5" />
              <h1>AI Features</h1>
            </button>
          </div>

          <div>
            {localStorage.getItem("user") == "recruiter" && (
              <button
                className="h-12 w-25 flex justify-center items-center rounded-xl text-black font-bold gap-x-2 bg-blue-400"
                onClick={() => dispatch(setHostSwitch())}
              >
                <img src="../plus-icon.png" alt="" className="h-5 w-5" />
                <h1>Host</h1>
              </button>
            )}
          </div>
        </div>
        {localStorage.getItem("userName") && <div onClick={()=>dispatch(setProfileTab())} className="h-15 w-15 flex justify-center items-center border-4 border-blue-600 rounded-full p-0">
          {profileData && profileData.payload && <img src={profileData.payload.profilePhoto} alt="" className="rounded-full"/>}
        </div>}
        {!localStorage.getItem("userName") && 
          <Link to="/account-type"><div className="font-bold text-white bg-blue-500 p-2 w-40 flex justify-center items-center rounded-xl">
             Sign In
          </div></Link>}
      </div>
    </div>
  );
};

export default Navbar;
