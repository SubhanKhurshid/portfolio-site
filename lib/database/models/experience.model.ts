import { Schema, model, models } from "mongoose";

// One row of the Experience section: a job, or (kind "education") a degree.
const ExperienceSchema = new Schema(
  {
    kind: { type: String, enum: ["work", "education"], default: "work" },
    role: { type: String, required: true }, // job title or degree
    org: { type: String, required: true }, // company or school
    url: { type: String, default: "" },
    period: { type: String, default: "" }, // free text, e.g. "2024 – 2025"
    summary: { type: String, default: "" },
    tech: { type: [String], default: [] },
    order: { type: Number, default: 0 }, // lower first
  },
  { timestamps: true }
);

const Experience = models.Experience || model("Experience", ExperienceSchema);
export default Experience;
