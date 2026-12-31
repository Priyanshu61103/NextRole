import fs from "fs";
import pdfParse from "pdf-parse-fork";
import interviewModel from "../models/interviewModel.js";

export async function interviewController(req, resp) {
  try {
    const userData = req.body;
    const resume = req.file;

    if (!resume) {
      return resp
        .status(400)
        .send({ message: "Resume Not Found", success: false });
    }

    const resumeFile = fs.readFileSync(resume.path);
    const parsedResume = await pdfParse(resumeFile);
    const resumeText = parsedResume.text || "";

    // Clean up temporary uploaded file
    fs.unlink(resume.path, (error) => {
      if (error) console.log("Temp file cleanup error:", error);
    });

    const mode = userData.mode || "Internship";
    const targetCompany = userData.targetCompany;
    const positionTitle = userData.positionTitle;
    const positionDescription = userData.positionDescription;
    const user  = userData.userName;

    if (!positionTitle || !targetCompany) {
      return resp.status(400).send({
        message: "Position title and target company are required",
        success: false,
      });
    }

    const systemPrompt = `You are a senior technical interviewer at a ${targetCompany} company conducting a ${mode} mock interview for the role of "${positionTitle}".
Job Description:
${positionDescription.slice(0, 1500)}

Candidate Resume:
${resumeText.slice(0, 2000)}

Instructions:
- Ask ONLY ONE concise, relevant question at a time.
- Tailor questions to the role, company type (${targetCompany}), job description, and candidate's resume projects/skills.
- Probe deeper if an answer is vague; do not give away full solutions mid-interview.
- Keep responses under 100 words.
- Start with a brief greeting and your first question.`;

    const result = await interviewModel.create({
      user,
      mode,
      targetCompany,
      positionTitle,
      positionDescription,
      resumeText,
      messagesArray: [
        {
          role: "system",
          content: systemPrompt,
        },
      ],
      status: "initialized",
    });

    if (result) {
      return resp.status(200).send({
        message: "Interview is Starting...",
        success: true,
        sessionId: result._id,
      });
    }

    return resp
      .status(400)
      .send({ message: "Interview Not Started", success: false });
  } catch (error) {
    console.log(error);
    return resp
      .status(500)
      .send({ message: "Internal Server Error", success: false });
  }
}

export async function fetchInterviewDataController(req,resp){
   try{
      const { user } = req.params;
      const result = await interviewModel.find({user});
      if(!result) return resp.status(500).send({message:"Interview History Not Fetched",success:false});
      return resp.status(200).send({message:"Interview History Fetched Successsfully",success:true,result});  
   }catch(error){
      console.log(error); 
      return resp.status(500).send({message:"Internal Server Error",success:false});  
   }
}

export async function fetchInterviewScoreController(req,resp){
   try{
      const { sessionId } = req.params;
      console.log(sessionId);
      const result = await interviewModel.findOne({_id:sessionId});
      if(!result) return resp.status(404).send({message:"Interview Data Not Fetched",success:false});
      return resp.status(200).send({message:"Interview Data Fetched Successsfully",success:true,result});     
   }catch(error){
      console.log(error); 
      return resp.status(500).send({message:"Internal Server Error",success:false}); 
   }
}