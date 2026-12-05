// One-off: put the starting experience entries in the database. Skips if any already exist.
// Run from the repo root: node scripts/seed-experience.mjs
import mongoose from "mongoose";
import nextEnv from "@next/env";

nextEnv.loadEnvConfig(process.cwd());
const uri = process.env.MONGODB_URI;
if (!uri) throw new Error("MONGODB_URI is missing");

const entries = [
  { kind: "work", order: 1, role: "AI Engineer", org: "Folio3", period: "2025 – now", url: "https://www.folio3.com",
    summary: "AI agents, RAG, computer vision and LLM serving for clients in automotive, enterprise software and collectibles." },
  { kind: "work", order: 2, role: "Trainee AI Engineer", org: "Folio3", period: "2025", url: "https://www.folio3.com",
    summary: "Medical imaging reports with LLMs, and a chatbot for government services." },
  { kind: "work", order: 3, role: "Software Developer", org: "Just People", period: "2024 – 2025",
    summary: "AI features for a workplace-management app with MERN, Ollama and Python." },
  { kind: "education", order: 1, role: "BS Artificial Intelligence", org: "FAST National University", period: "2021 – 2025" },
];

await mongoose.connect(uri, { dbName: process.env.MONGODB_DB ?? "portfolio-subhan" });
const col = mongoose.connection.db.collection("experiences"); // mongoose's collection name for model "Experience"
const now = new Date();
if (await col.countDocuments()) {
  console.log("experiences already has entries, nothing added");
} else {
  await col.insertMany(entries.map((e) => ({ url: "", summary: "", tech: [], ...e, createdAt: now, updatedAt: now })));
  console.log(`added ${entries.length} entries`);
}
await mongoose.disconnect();
