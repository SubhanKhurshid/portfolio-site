// Everything about you that is not a post, project or experience entry (those live in the database).
export const site = {
  name: "Subhan Khurshid",
  title: "AI Engineer",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://subhankhurshid.vercel.app",
  description:
    "I build LLM agents, search and vision systems, and the software that puts them in front of people.",
  intro: [
    "I'm an AI engineer at Folio3. I like working on both sides of a product: building the model, and building the system it runs in so real people can use it.",
    "Lately that has meant AI agents, retrieval and semantic search, vision-language models, and making them fast and cheap enough for production. Before AI, I built full-stack web apps, and I still enjoy backend and cloud work in Python, Java and AWS.",
    "I write here about problems I've worked on and what I learned from them.",
  ],
  links: {
    github: "https://github.com/SubhanKhurshid",
    linkedin: "https://www.linkedin.com/in/subhankhurshid/",
    email: "subhan.khurshid2236@gmail.com",
    resume: "/resume.pdf",
  },
};
