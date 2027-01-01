import multer from "multer";
import path from "path";
import fs from "fs";

const createDiskStorage = (location) => {
  const uploadDir = path.join(process.cwd(), "src", "uploads", location);
  fs.mkdirSync(uploadDir, { recursive: true });

  return multer.diskStorage({
    destination: (req, file, cb) => {
      fs.mkdirSync(uploadDir, { recursive: true });
      cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
      const safeName = file.originalname.replace(/\s+/g, "_");
      cb(null, `${Date.now()}-${safeName}`);
    },
  });
};

export const resumeUpload = multer({ storage: createDiskStorage("resume") });
export const jobUpload = multer({ storage: createDiskStorage("job-logo") });
export const internshipUpload = multer({
  storage: createDiskStorage("internship-logo"),
});
export const editProfileUpload = multer({
  storage: createDiskStorage("edit-profile"),
});
export const resumeAnalysisUpload = multer({
  storage: createDiskStorage("resume-analysis"),
});
export const aiInterviewResumeUpload = multer({
  storage: createDiskStorage("ai-interview-resume"),
});