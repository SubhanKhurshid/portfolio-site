import { Schema, model, models } from "mongoose";

// Old projects have achieved / implementation text and techStack as one comma string: lib/content.ts handles both.
const ProjectSchema = new Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, unique: true, sparse: true },
    description: { type: String, default: "" }, // one-line summary
    content: { type: String, default: "" }, // markdown write-up
    techStack: { type: Schema.Types.Mixed, default: [] }, // string[] (old: "a, b, c")
    liveSite: { type: String, default: "" },
    github: { type: String, default: "" },
    imageUrl: { type: String, default: "" },
    featured: { type: Boolean, default: false },
    published: { type: Boolean, default: true },
    order: { type: Number, default: 0 }, // lower first
    achieved: { type: String },
    implementation: { type: String },
  },
  { timestamps: true }
);

const Project = models.Project || model("Project", ProjectSchema);
export default Project;
