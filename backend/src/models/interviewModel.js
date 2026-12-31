import mongoose from "mongoose";

const interviewSchema = new mongoose.Schema(
  {
    user: {
      type: String,
      required: true,
    },
    mode: {
      type: String,
      enum: ["job", "internship"],
      default: "Internship",
    },
    targetCompany: {
      type: String,
      enum: ["service-based", "product-based", "startup"],
      required: true,
    },
    positionTitle: {
      type: String,
      required: true,
      trim: true,
    },
    resumeText: {
      type: String,
      default: "",
    },
    positionDescription: {
      type: String,
      default: "",
    },
    messagesArray: [
      {
        role: {
          type: String,
          enum: ["assistant", "user", "system"],
          required: true,
        },
        content: {
          type: String,
          required: true,
        },
        createdAt: {
          type: Date,
          default: Date.now,
        },
        updatedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    feedback: [
      {
        score: {
          type: Number,
        },
        summary: {
          type: String,
        },
        strengths: [
          {
            type: String,
          },
        ],
        pointsToImprove: [
          {
            type: String,
          },
        ],
      },
    ],
    status: {
      type: String,
      enum: ["initialized","in-progress","completed","abondoned"],
      default: "in-progress",
    },
  },
  { timestamps: true }
);

const interviewModel = mongoose.model("Interview", interviewSchema);

export default interviewModel;