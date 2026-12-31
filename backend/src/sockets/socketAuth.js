import jwt from "jsonwebtoken";

export function socketAuth(io){
    io.use(async(socket,next) => {
        const cookieHeader = socket.handshake.headers.cookie || "";
        const headerArray = cookieHeader.split(";");
        const tokenInfo = headerArray.find((data)=>data.includes("token"));
        const token = tokenInfo.split("=")[1];
        console.log("Starting Socket Authentication Process"); 
        if(!token){
           return next(new Error("Unauthorized User")); 
        }
        const JWT_SECRETKEY = process.env.JWT_SECRETKEY;
        await jwt.verify(token,JWT_SECRETKEY,(error,decoded)=>{
            if(error){
                return next(new Error("Unauthorized User"));
            }
            socket.userName  = decoded.userName;
            console.log("Authenticated User");
            next();
        })
    })
}