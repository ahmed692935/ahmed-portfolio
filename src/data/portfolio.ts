import Me from "../assets/me.jpeg";

export interface Profile {
  name: string;
  roles: string[];
  headline: string;
  intro: string;
  about: string;
  email: string;
  linkedin: string;
  github: string;
  cv: string;
  photo: string;
  facts: { label: string; value: string }[];
}

export type CoverType =
  | "voice"
  | "tutor"
  | "avatar"
  | "lessons"
  | "repair"
  | "form";

export interface Project {
  id: string;
  title: string;
  summary: string;
  detail: string;
  skills: string[];
  link: string;
  image: string; // e.g. "/powering-ai.png" replaces the animated cover
  color: string;
  cover: CoverType;
}

export const profile: Profile = {
  name: "Muhammad Ahmed Masoom",
  roles: ["Front-End Developer", "React Developer", "Next.js Developer"],
  headline: "I build interfaces you can talk to.",
  intro:
    "I’m Muhammad Ahmed Masoom, a front-end developer in Lahore. I turn complex products into fast, clear screens, from learning platforms to AI that answers out loud.",
  about:
    "People decide in seconds whether a product is easy to use. I build the screens that help them say yes. At Artificizen, I work on AI products with live voice and avatars, and a learning platform with international users. Before that, I built tools for repair shops and students. Bring me a complicated product, and I’ll make it feel simple.",
  email: "m.ahmedmasoom2001@gmail.com",
  linkedin: "https://linkedin.com/in/m-ahmed-2abaa0295",
  github: "https://github.com/ahmed692935",
  cv: "/Muhammad-Ahmed-Masoom-CV.pdf",
  //   cv: "https://drive.google.com/file/d/1vqio2Sf8Q4b1DePaDzRxX0BlEKIAEp4f/view?usp=drive_link",
  photo: Me,
  facts: [
    { label: "Based in", value: "Lahore, Pakistan" },
    { label: "Now at", value: "Artificizen" },
    { label: "Degree", value: "BS Computer Science" },
    { label: "Certificate", value: "Responsive Web Design" },
    { label: "Currently learning", value: "Python" },
    { label: "Speaks", value: "English and Urdu" },
  ],
};

export const socials = [
  { label: "LinkedIn", url: profile.linkedin },
  { label: "GitHub", url: profile.github },
].filter((social) => social.url !== "");

export const projects: Project[] = [
  {
    id: "powering-ai",
    title: "Powering AI",
    summary: "An AI platform people can speak with in real time",
    detail:
      "I developed the front end, including low-latency voice-to-voice communication. Role-based access gives each type of user their own features, permissions and workflows.",
    skills: ["React", "Tailwind CSS", "React Query", "WebRTC", "WebSockets"],
    link: "",
    image: "",
    color: "#ff7a45",
    cover: "voice",
  },
  {
    id: "awfera",
    title: "Awfera ALMS",
    summary: "A learning management system",
    detail:
      "I built the user interface, turned customised Ant Design components into reusable parts, and connected the screens to the API.",
    skills: [
      "React",
      "TypeScript",
      "React Query",
      "Ant Design",
      "Tailwind CSS",
    ],
    link: "",
    image: "",
    color: "#8fb4ff",
    cover: "lessons",
  },
  {
    id: "quick-solutions",
    title: "Quick Solutions",
    summary: "A portal for mobile and laptop repairs and returns",
    detail:
      "I built the Legal Warranty and Withdrawal Case modules. Custom Frappe Doctypes let client teams add data and process customer submissions themselves.",
    skills: ["React", "Redux Toolkit", "Frappe", "Tailwind CSS"],
    link: "",
    image: "",
    color: "#f4d35e",
    cover: "repair",
  },
  {
    id: "skillwarp",
    title: "SkillWarp",
    summary: "An AI tutoring platform for education providers",
    detail:
      "I’m building the front end, which is in progress. Parents add their children and follow their progress, while students learn through AI chat, live voice tutoring, quizzes and flashcards based on their own coursework.",
    skills: ["React", "React Query", "Tailwind CSS", "Web Sockets"],
    link: "",
    image: "",
    color: "#b9a3ff",
    cover: "tutor",
  },
  {
    id: "todo-ai",
    title: "TODO AI",
    summary: "AI avatars that advise health and beauty customers",
    detail:
      "I built the front end and integrated HeyGen avatars, which act as virtual consultants for pharmacies, clinics and beauty brands. The platform also includes a no-code training dashboard and a developer API.",
    skills: [
      "React",
      "Tailwind CSS",
      "Redux Toolkit",
      "HeyGen",
      "API integration",
    ],
    link: "",
    image: "",
    color: "#ff9ec4",
    cover: "avatar",
  },
];
