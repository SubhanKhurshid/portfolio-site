import { Schema, model, models } from "mongoose";

// Collection stays "blogs" so posts written with the old dashboard still show up.
// Old posts have only title / description / imageUrl / featured: lib/content.ts fills the rest.
const BlogSchema = new Schema(
  {
    title: { type: String, required: true, unique: true },
    slug: { type: String, unique: true, sparse: true },
    summary: { type: String, default: "" },
    content: { type: String, default: "" }, // markdown
    tags: { type: [String], default: [] },
    imageUrl: { type: String, default: "" }, // cover, optional
    published: { type: Boolean, default: true },
    publishedAt: { type: Date },
    featured: { type: Boolean, default: false },
    description: { type: String }, // old posts: plain text body
  },
  { timestamps: true }
);

const Blog = models.Blog || model("Blog", BlogSchema);
export default Blog;
