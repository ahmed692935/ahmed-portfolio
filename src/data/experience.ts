export interface Company {
  id: string;
  name: string;
  role: string;
  dates: string;
  points: string[];
  tools: string;
}

export interface Education {
  id: string;
  name: string;
  role: string;
  dates: string;
}

export interface JourneyItem extends Education {
  points?: string[];
  tools?: string;
}

export interface Skill {
  name: string;
  use: string;
}

export interface SkillGroup {
  title: string;
  items: Skill[];
}

export interface GroupedSkill extends Skill {
  group: string;
}

export const companies: Company[] = [
  {
    id: "artificizen",
    name: "Artificizen",
    role: "Front-End Developer",
    dates: "July 2025 to present",
    points: [
      "Build SaaS products with reusable, accessible interfaces",
      "Added real-time, two-way voice with WebRTC and WebSockets",
      "Created interactive avatar experiences with live voice",
      "Build and maintain an LMS serving international users",
      "Improved performance with lazy loading, API caching and code optimisation",
    ],
    tools:
      "React, Next.js, TypeScript, Tailwind CSS, Redux Toolkit, React Query",
  },
  {
    id: "havenir",
    name: "Havenir Solutions",
    role: "React Developer",
    dates: "December 2024 to June 2025",
    points: [
      "Worked on a web application for mobile repair appointments",
      "Created custom Doctypes and client-side scripts to streamline workflows",
      "Developed print formats in ERPNext",
    ],
    tools: "React, Frappe, ERPNext",
  },
  {
    id: "xeven",
    name: "Xeven Solutions",
    role: "Front-End Developer, previously intern",
    dates: "February to December 2024",
    points: [
      "Worked on a learning platform for students of different age groups",
      "Contributed to multiple landing pages",
      "Supported smaller projects with UI design and front-end work",
    ],
    tools: "React, JavaScript, Tailwind CSS, Bootstrap, HTML, CSS",
  },
];

export const education: Education[] = [
  {
    id: "bscs",
    name: "University of South Asia, Lahore",
    role: "BS Computer Science",
    dates: "September 2019 to October 2023",
  },
  {
    id: "fsc",
    name: "Govt College of Science, Lahore",
    role: "F.Sc. Pre-Engineering",
    dates: "April 2017 to July 2019",
  },
];

export const journey: JourneyItem[] = [...companies, ...education];

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    items: [
      {
        name: "JavaScript",
        use: "Used since my internship at Xeven Solutions.",
      },
      { name: "TypeScript", use: "Used at Artificizen and on Awfera ALMS." },
      { name: "HTML5", use: "Used since my internship at Xeven Solutions." },
      { name: "CSS3", use: "Used since my internship at Xeven Solutions." },
    ],
  },
  {
    title: "Frameworks and data",
    items: [
      { name: "React", use: "The base of my work at all three companies." },
      {
        name: "Next.js",
        use: "Used for production SaaS applications at Artificizen.",
      },
      {
        name: "Redux Toolkit",
        use: "Used at Artificizen and on the Quick Solutions portal.",
      },
      { name: "React Query", use: "Used on Powering AI and Awfera ALMS." },
    ],
  },
  {
    title: "Real-time",
    items: [
      {
        name: "WebRTC",
        use: "Used for voice-to-voice communication on Powering AI.",
      },
      {
        name: "WebSockets",
        use: "Used for low-latency AI interactions on Powering AI.",
      },
      { name: "HeyGen", use: "Used for AI avatars on TODO AI." },
    ],
  },
  {
    title: "Interface",
    items: [
      {
        name: "Tailwind CSS",
        use: "Used on Powering AI, Awfera ALMS and landing pages.",
      },
      {
        name: "Ant Design",
        use: "Customised into reusable components for Awfera ALMS.",
      },
      {
        name: "Material UI",
        use: "A component library I use for React interfaces.",
      },
      {
        name: "shadcn/ui",
        use: "A component collection I use for React interfaces.",
      },
      {
        name: "Bootstrap 5",
        use: "Used during my internship at Xeven Solutions.",
      },
    ],
  },
  {
    title: "Platforms and tools",
    items: [
      { name: "Firebase", use: "Stored form data for my portfolio generator." },
      {
        name: "Frappe",
        use: "Used for custom Doctypes and scripts at Havenir Solutions.",
      },
      { name: "ERPNext", use: "Used for print formats at Havenir Solutions." },
      {
        name: "Vercel",
        use: "A platform I use for hosting front-end projects.",
      },
      { name: "AWS EC2", use: "A cloud server platform I have worked with." },
    ],
  },
];

export const skills: GroupedSkill[] = skillGroups.flatMap((group) =>
  group.items.map((item) => ({ ...item, group: group.title })),
);
