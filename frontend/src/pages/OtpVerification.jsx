import React, { useState } from "react";
import OTPInput from "react-otp-input";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const OtpVerification = () => {
  const [otp, setOtp] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const { signUpData } = location.state;
  const VITE_BACKEND_URL=import.meta.env.VITE_BACKEND_URL;
  const submitHandler = async () => {
    try {
      const response = await fetch(`${VITE_BACKEND_URL}/otp-verification`, {
        method: "POST",
        body: JSON.stringify(signUpData),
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
        toast.success(data.message);
        navigate("/profile-details", { state: { signUpData } });
        return;
      }
      toast.error(data.message);
    } catch (error) {
      console.log("Error Catched: ", error);
      toast.error("Internal Server Error");
    }
  };
  return (
    <div className="w-full lg:min-w-screen min-h-screen overflow-x-hidden px-2 sm:px-4 py-8 lg:p-0 flex justify-center items-center bg-[url(../job.png)] bg-cover">
      <div className="h-auto min-h-60 w-full max-w-100 lg:w-100 bg-white rounded-2xl p-3 sm:p-4">
        <div className="text-center">
          <h1 className="font-bold text-md lg:text-lg">Otp Verification</h1>
          <p className="text-xs lg:text-sm text-gray-600">
            Please give otp sent on your email address
          </p>
          <div className="my-6 sm:my-8 flex justify-center lg:block lg:ml-12 overflow-x-auto">
            <OTPInput
              value={otp}
              onChange={setOtp}
              numInputs={6}
              renderSeparator={<span>-</span>}
              renderInput={(props) => <input {...props} />}
              inputStyle={{
                height: "40px",
                width: "40px",
                border: "2px solid black",
                borderRadius: "20%",
              }}
            />
          </div>
          <button
            onClick={submitHandler}
            className="bg-black text-white font-semibold p-2 w-full max-w-70 lg:w-70 rounded-2xl"
          >
            Submit Otp
          </button>
        </div>
      </div>
    </div>
  );
};

export default OtpVerification;
