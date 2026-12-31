import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AccountType = () => {
  const [accountType, setAccountType] = useState("");  
  const navigate = useNavigate();
  const accountHandler = (user) => {
     localStorage.setItem("user",user);
     setAccountType(user);
     setTimeout(()=>{
        navigate("/signup");   
     },2000);
     return;
  }  

  return (
    <div className="flex justify-center items-center min-h-screen w-full overflow-x-hidden p-4 lg:p-0 lg:h-screen lg:w-screen bg-[rgb(25,25,25)]">
      <div className="flex flex-col md:flex-row h-auto lg:h-120 w-full max-w-240 lg:w-240 rounded-2xl bg-[rgb(14,14,14)] overflow-hidden">
        <div className="flex bg-blue-600 items-end justify-center h-56 sm:h-64 md:h-auto lg:h-full w-full md:w-2/5 lg:w-100 border-b-4 md:border-b-0 md:border-r-4 border-blue-600 rounded-t-2xl md:rounded-tr-none md:rounded-bl-2xl md:rounded-tl-2xl shrink-0">
          <div className="flex flex-col items-center lg:block">
            <img
              src="../public/logo_favicon.png"
              alt=""
              className="h-16 sm:h-20 lg:h-35 relative lg:left-33"
            />
            <img src="../public/students_signup_image.png" alt="" className="max-h-36 sm:max-h-44 lg:max-h-none object-contain" />
          </div>
        </div>
        <div className="p-5 sm:p-6 lg:p-5 flex-1">
          <h1 className="text-gray-200 font-bold text-2xl sm:text-3xl lg:text-4xl">Identify your account type</h1>
          <h2 className="text-gray-200 text-sm m-1">
            Join NextRole to find the best opportunities for both candidate and
            recruiters
          </h2>
          <button onClick={()=>accountHandler("candidate")} className={accountType != "candidate" ? "flex justify-center items-center h-20 lg:h-30 w-full lg:w-100 rounded-xl bg-blue-600 text-xl lg:text-2xl font-bold my-5 lg:my-10":"flex justify-center items-center h-20 lg:h-30 w-full lg:w-100 rounded-xl bg-blue-600 border-2 border-white text-xl lg:text-2xl font-bold my-5 lg:my-10"}>Candidate</button>
          <button onClick={()=>accountHandler("recruiter")} className={accountType != "recruiter" ? "flex justify-center items-center h-20 lg:h-30 w-full lg:w-100 rounded-xl bg-blue-600 text-xl lg:text-2xl font-bold my-5 lg:my-10":"flex justify-center items-center h-20 lg:h-30 w-full lg:w-100 rounded-xl bg-blue-600 border-2 border-white text-xl lg:text-2xl font-bold my-5 lg:my-10"}>Recruiter</button>
        </div>
      </div>
    </div>
  );
};

export default AccountType;
