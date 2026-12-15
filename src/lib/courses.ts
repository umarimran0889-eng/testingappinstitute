export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
  "http://localhost:3000";

export type Course = {
  slug: string;
  name: string;
  short: string;
  flagship?: boolean;
  weeks: number;
  total: number;
  monthly: number;
  schedule: string;
  summary: string;
  audience: string;
  modules: { title: string; weeks: string; items: string[]; project: string }[];
};

export const courses: Course[] = [
  {
    slug: "applied-ai",
    name: "Applied AI",
    short: "Python, machine learning, RAG and agents, shipped as real projects.",
    flagship: true,
    weeks: 12,
    total: 60000,
    monthly: 20000,
    schedule: "Mon / Wed / Fri, 7:00 to 9:00 PM",
    summary:
      "Twelve weeks, three real projects and a portfolio you can show an employer or client. Taught onsite in Bahria Town, Lahore and online.",
    audience: "Some exposure to code helps; Block 1 builds a Python baseline for everyone.",
    modules: [
      {
        title: "Foundations and data",
        weeks: "Weeks 1 to 4",
        items: [
          "Python with NumPy, pandas and Jupyter",
          "Statistics: distributions, sampling and A/B testing",
          "Cleaning and visualising real data",
          "SQL, Git and GitHub",
        ],
        project: "End-to-end data analysis with a dashboard",
      },
      {
        title: "Machine learning and modelling",
        weeks: "Weeks 5 to 8",
        items: [
          "Supervised learning: regression, classification, evaluation",
          "Unsupervised learning: clustering and dimensionality reduction",
          "Tree-based models and gradient boosting",
          "Neural network fundamentals with PyTorch",
          "Feature engineering",
        ],
        project: "A deployed ML model behind a real API",
      },
      {
        title: "Applied generative AI",
        weeks: "Weeks 9 to 12",
        items: [
          "LLM fundamentals: prompting, context, structured output",
          "Retrieval-augmented generation (RAG)",
          "Vector databases and semantic search",
          "Agents and tool use",
          "Evaluating, monitoring and improving AI in production",
        ],
        project: "Capstone: ship an AI product and present it to a panel",
      },
    ],
  },
  {
    slug: "full-stack",
    name: "Full Stack Web Development",
    short: "React, Node and PostgreSQL, with deployed applications.",
    weeks: 12,
    total: 36000,
    monthly: 12000,
    schedule: "Tue / Thu / Sat, 7:00 to 9:00 PM",
    summary: "Build and deploy complete web applications, from the interface to the database.",
    audience: "No prior experience required.",
    modules: [
      {
        title: "Front end",
        weeks: "Weeks 1 to 4",
        items: ["HTML, CSS and responsive layout", "JavaScript and TypeScript", "React fundamentals"],
        project: "A responsive multi-page site",
      },
      {
        title: "Back end and data",
        weeks: "Weeks 5 to 8",
        items: ["Node.js and REST APIs", "PostgreSQL and data modelling", "Authentication"],
        project: "A database-backed API",
      },
      {
        title: "Full stack delivery",
        weeks: "Weeks 9 to 12",
        items: ["Next.js", "Testing and deployment", "Working with Git in a team"],
        project: "Capstone: a deployed full stack application",
      },
    ],
  },
  {
    slug: "digital-marketing",
    name: "Digital Marketing + SEO",
    short: "Campaigns, SEO, paid ads and social, with a real campaign in your portfolio.",
    weeks: 8,
    total: 24000,
    monthly: 12000,
    schedule: "Mon / Wed / Fri, 5:30 to 7:00 PM",
    summary: "Plan, run and measure campaigns across search, paid and social channels.",
    audience: "No prior experience required.",
    modules: [
      {
        title: "Search and content",
        weeks: "Weeks 1 to 4",
        items: ["Keyword research and on-page SEO", "Content strategy", "Analytics fundamentals"],
        project: "An SEO audit and content plan",
      },
      {
        title: "Paid and social",
        weeks: "Weeks 5 to 8",
        items: ["Paid search and social advertising", "Email and funnel basics", "Reporting"],
        project: "Capstone: a live campaign with a results report",
      },
    ],
  },
  {
    slug: "graphic-design",
    name: "Graphic Design & Video Editing",
    short: "Design and video to a sellable standard, with a live profile.",
    weeks: 8,
    total: 19800,
    monthly: 9900,
    schedule: "Tue / Thu / Sat, 5:30 to 7:00 PM",
    summary: "Learn the tools and the craft to produce work clients will pay for.",
    audience: "No prior experience required.",
    modules: [
      {
        title: "Design",
        weeks: "Weeks 1 to 4",
        items: ["Layout, typography and colour", "Brand identity basics", "Social and print assets"],
        project: "A small brand identity pack",
      },
      {
        title: "Video",
        weeks: "Weeks 5 to 8",
        items: ["Editing fundamentals", "Motion and titles", "Exporting and delivery"],
        project: "Capstone: a portfolio reel and a live freelance profile",
      },
    ],
  },
  {
    slug: "ecommerce",
    name: "E-commerce",
    short: "Your own online store, selling locally and internationally.",
    weeks: 8,
    total: 24000,
    monthly: 12000,
    schedule: "To be announced",
    summary: "Set up, launch and run an online store from product to payment to fulfilment.",
    audience: "No prior experience required.",
    modules: [
      {
        title: "Build the store",
        weeks: "Weeks 1 to 4",
        items: ["Product research and sourcing", "Store setup and branding", "Payments and shipping"],
        project: "A configured, launch-ready store",
      },
      {
        title: "Sell",
        weeks: "Weeks 5 to 8",
        items: ["Marketplaces and local selling", "Advertising basics", "Customer service and operations"],
        project: "Capstone: a live store with first sales activity",
      },
    ],
  },
];

export const getCourse = (slug: string) => courses.find((c) => c.slug === slug);

export const pkr = (n: number) => `PKR ${n.toLocaleString("en-GB")}`;

export const site = {
  name: "Hope Institute",
  whatsapp: "+92 311 1146 839",
  whatsappLink: "https://wa.me/923111146839",
  phone: "042 3643 6211",
  email: "hello@linvexinstitute.com",
  address: "Bahria Town, Lahore, Pakistan",
  nextCohort: "Applied AI Cohort 02 starts 1 September 2026",
};
