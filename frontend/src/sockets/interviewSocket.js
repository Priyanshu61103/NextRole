import {io} from "socket.io-client";

const VITE_BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export const interviewSocket = io(VITE_BACKEND_URL,{
   withCredentials:true,
   autoConnect:false
});