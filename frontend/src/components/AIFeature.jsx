import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { setButton } from "../utils/redux/slice/buttonSlice/buttonSlice";

const AIFeature = () => {
  const button = useSelector((state) => state.button.value);
  const dispatch = useDispatch();

  useEffect(() => {
    if (button == "on") {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [button]);

  if (button != "on") return null;

  return (
    <div
      onClick={() => dispatch(setButton())}
      className="fixed inset-0 z-80 bg-black/50"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="hidden lg:block h-50 w-100 rounded-xl relative top-18 left-220 z-90"
        style={{ backgroundColor: "rgb(20, 20, 20)" }}
      >
        <Link to="/ai-interview" onClick={() => dispatch(setButton())}>
          <div className="h-25 w-90 m-4 border-b-2 border-b-blue-400 text-gray-300 text-xl flex items-center justify-center">
            <div className="flex gap-5">
              <img src="ailogo2.png" alt="" className="h-12 w-12" />
              <div>
                <h1 className="font-semibold">AI-Mock Interview</h1>
                <p className="text-xs">
                  {" "}
                  Master your concepts with AI-Powered full-length mock tests
                </p>
              </div>
              <div>
                <img
                  src="../plus-icon-2.png"
                  alt=""
                  className="h-6 w-8 relative top-4"
                />
              </div>
            </div>
          </div>
        </Link>
        <Link to="/resume" onClick={() => dispatch(setButton())}>
          <div className="h-25 w-90 mx-4 text-gray-300 text-xl flex justify-center">
            <div className="flex gap-5">
              <img src="ailogo2.png" alt="" className="h-12 w-12" />
              <div>
                <h1 className="font-semibold">Resume Analysis</h1>
                <p className="text-xs">
                  {" "}
                  Gives you the most concise Resume Feedback
                </p>
              </div>
              <div>
                <img
                  src="../plus-icon-2.png"
                  alt=""
                  className="h-6 w-6 relative top-4"
                />
              </div>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default AIFeature;