import spotterPoster from "../assets/projects/spotter.png";
import kaiwaPoster from "../assets/projects/kaiwa.png";
import solaPoster from "../assets/projects/sola.png";
import jaoPoster from "../assets/projects/jao.png";

export interface Project {
  index: string;
  name: string;
  role: string;
  description: string;
  tags: string[];
  href: string;
  image: string; // real project poster (bundled by Vite)
  imageLabel: string; // placeholder label / alt fallback
  demo?: string; // filename in /public/demos — preview video for the lightbox
}

/** Ordered by prominence — coolest first. */
export const projects: Project[] = [
  {
    index: "01",
    name: "Spotter",
    role: "Mobile App · Solo Dev",
    description:
      "An AI-powered food & calorie tracker built for the Philippines. Snap a meal and Gemini estimates the macros in seconds — then that food is saved to your collection, so you can log it again anytime, even offline. Everything syncs to Supabase once you're back online.",
    tags: ["React Native", "Expo", "TypeScript", "Supabase", "Gemini API"],
    href: "https://spotter-ph.vercel.app/",
    image: spotterPoster,
    imageLabel: "SPOTTER — app.png",
    demo: "spotter.mp4",
  },
  {
    index: "02",
    name: "Kaiwa",
    role: "Desktop App · Solo Dev",
    description:
      "会話 — a private Japanese conversation tutor that runs entirely on your own machine. Speak, roleplay 36 scenarios, get live corrections, and review vocab with spaced repetition. No account, no cloud, no subscription.",
    tags: ["FastAPI", "SQLite", "Ollama", "whisper.cpp", "Local-first AI"],
    href: "https://yeshsanchez.github.io/Kaiwa",
    image: kaiwaPoster,
    imageLabel: "KAIWA — chat.png",
    demo: "kaiwa.mp4",
  },
  {
    index: "03",
    name: "Sola",
    role: "Desktop App · Solo Dev",
    description:
      "A Jarvis-style second brain for the Mac. Voice in, voice out, wrapped in a living neural dashboard. It files every conversation into a markdown knowledge base, dispatches worker agents into your repos, and briefs you each morning.",
    tags: ["React", "TypeScript", "Electron", "Claude Agent SDK", "Node"],
    href: "https://github.com/yeshsanchez/Sola",
    image: solaPoster,
    imageLabel: "SOLA — dashboard.png",
    demo: "sola.mp4",
  },
  {
    index: "04",
    name: "Jao",
    role: "Mobile + Web · Client Work",
    description:
      "An ordering app and admin suite for a real bakery — browse a curated menu, order, and leave feedback, while the owner manages products, specials, and orders from a companion dashboard.",
    tags: [".NET MAUI", "ASP.NET Core", "C#", "Cloudinary"],
    href: "https://github.com/yeshsanchez/jao",
    image: jaoPoster,
    imageLabel: "JAO — menu.png",
    demo: "jao.mp4",
  },
];
