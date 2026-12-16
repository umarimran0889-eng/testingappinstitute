export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
  "http://localhost:3000";

export type Credit = { name: string; url: string };

export type Course = {
  image?: string;
  credit?: Credit;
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
  {
    "slug": "data-analytics",
    "name": "Data Analytics",
    "short": "Spreadsheets, SQL and dashboards that turn raw data into decisions.",
    "weeks": 8,
    "monthly": 12000,
    "schedule": "Mon / Wed, 7:00 to 9:00 PM",
    "summary": "Learn to clean, analyse and present data so that teams can act on it, using the tools analysts use every day.",
    "audience": "No prior experience required.",
    "image": "/images/courses/data-analytics.jpg",
    "credit": {
      "name": "Luke Chesser",
      "url": "https://unsplash.com/photos/JKUTrJ4vK00"
    },
    "modules": [
      {
        "title": "Data foundations",
        "weeks": "Weeks 1 to 4",
        "items": [
          "Spreadsheets for analysis",
          "SQL queries, joins and aggregation",
          "Cleaning and preparing messy data"
        ],
        "project": "A cleaned dataset and written analysis of sales data"
      },
      {
        "title": "Insight and dashboards",
        "weeks": "Weeks 5 to 8",
        "items": [
          "Data visualisation principles",
          "Building dashboards in a BI tool",
          "Telling a clear story with data"
        ],
        "project": "Capstone: an interactive business dashboard with a short presentation"
      }
    ],
    "total": 24000
  },
  {
    "slug": "cybersecurity",
    "name": "Cybersecurity Fundamentals",
    "short": "How attacks work and how to defend systems, practised in safe labs.",
    "weeks": 10,
    "monthly": 15000,
    "schedule": "Tue / Thu, 7:00 to 9:00 PM",
    "summary": "Build a practical grounding in security: networking, Linux, common vulnerabilities and defensive habits, using deliberately vulnerable practice labs only.",
    "audience": "Basic computer skills; no security background needed.",
    "image": "/images/courses/cybersecurity.jpg",
    "credit": {
      "name": "FlyD",
      "url": "https://unsplash.com/photos/mT7lXZPjk7U"
    },
    "modules": [
      {
        "title": "Foundations",
        "weeks": "Weeks 1 to 5",
        "items": [
          "Networking basics",
          "The Linux command line",
          "Common threats and the OWASP Top 10"
        ],
        "project": "A personal security audit checklist"
      },
      {
        "title": "Defence",
        "weeks": "Weeks 6 to 10",
        "items": [
          "Authentication and password management",
          "Securing web applications",
          "Incident response basics and professional ethics"
        ],
        "project": "Capstone: a written security assessment of a practice application"
      }
    ],
    "total": 45000
  },
  {
    "slug": "mobile-app-development",
    "name": "Mobile App Development",
    "short": "Build and publish cross-platform apps with Flutter.",
    "weeks": 12,
    "monthly": 14000,
    "schedule": "Tue / Thu / Sat, 6:00 to 8:00 PM",
    "summary": "Go from your first screen to a finished app that runs on Android and iOS from a single codebase.",
    "audience": "Some programming exposure helps; the first weeks cover the basics.",
    "image": "/images/courses/mobile-app-development.jpg",
    "credit": {
      "name": "Rahul Chakraborty",
      "url": "https://unsplash.com/photos/xsGxhtAsfSA"
    },
    "modules": [
      {
        "title": "Dart and Flutter basics",
        "weeks": "Weeks 1 to 4",
        "items": [
          "The Dart language",
          "Widgets and layouts",
          "Navigation between screens"
        ],
        "project": "A multi-screen starter app"
      },
      {
        "title": "Data and state",
        "weeks": "Weeks 5 to 8",
        "items": [
          "State management",
          "Calling web APIs",
          "Local storage"
        ],
        "project": "An app that loads and saves real data"
      },
      {
        "title": "Ship it",
        "weeks": "Weeks 9 to 12",
        "items": [
          "Testing and debugging",
          "Preparing a store listing",
          "Release builds"
        ],
        "project": "Capstone: a complete app ready for release"
      }
    ],
    "total": 42000
  },
  {
    "slug": "ui-ux-design",
    "name": "UI/UX Design",
    "short": "Research, wireframes and prototypes that users can actually use.",
    "weeks": 8,
    "monthly": 12000,
    "schedule": "Mon / Wed, 5:30 to 7:30 PM",
    "summary": "Learn the design process end to end: understand users, sketch ideas, prototype in Figma and test with real people.",
    "audience": "No prior experience required.",
    "image": "/images/courses/ui-ux-design.jpg",
    "credit": {
      "name": "Alvaro Reyes",
      "url": "https://unsplash.com/photos/KxVlKiqQObU"
    },
    "modules": [
      {
        "title": "Research and structure",
        "weeks": "Weeks 1 to 4",
        "items": [
          "User research and personas",
          "User flows and wireframes",
          "Visual hierarchy, type and colour"
        ],
        "project": "Wireframes for a small product"
      },
      {
        "title": "Prototype and test",
        "weeks": "Weeks 5 to 8",
        "items": [
          "High-fidelity design in Figma",
          "Interactive prototypes",
          "Usability testing and iteration"
        ],
        "project": "Capstone: a tested prototype written up as a portfolio case study"
      }
    ],
    "total": 24000
  },
  {
    "slug": "cloud-devops",
    "name": "Cloud and DevOps",
    "short": "Containers, pipelines and cloud deployment, end to end.",
    "weeks": 10,
    "monthly": 15000,
    "schedule": "Mon / Wed / Fri, 8:00 to 9:30 PM",
    "summary": "Learn how modern teams build, ship and run software reliably, from version control to automated deployment.",
    "audience": "Some programming or IT exposure recommended.",
    "image": "/images/courses/cloud-devops.jpg",
    "credit": {
      "name": "Domaintechnik",
      "url": "https://unsplash.com/photos/VHmBX7FnXw0"
    },
    "modules": [
      {
        "title": "Foundations",
        "weeks": "Weeks 1 to 5",
        "items": [
          "Linux and shell scripting",
          "Git workflows",
          "Containers with Docker"
        ],
        "project": "A containerised web application"
      },
      {
        "title": "Pipelines and cloud",
        "weeks": "Weeks 6 to 10",
        "items": [
          "Continuous integration and delivery",
          "Cloud compute, storage and networking basics",
          "Monitoring and logging"
        ],
        "project": "Capstone: deploy an application through an automated pipeline"
      }
    ],
    "total": 45000
  },
  {
    "slug": "python-programming",
    "name": "Python Programming",
    "short": "The friendliest first programming language, taught through projects.",
    "weeks": 8,
    "monthly": 9900,
    "schedule": "Tue / Thu, 5:30 to 7:30 PM",
    "summary": "Learn to read, write and debug Python, and use it to automate real tasks.",
    "audience": "No prior experience required.",
    "image": "/images/courses/python-programming.jpg",
    "credit": {
      "name": "Chris Ried",
      "url": "https://unsplash.com/photos/ieic5Tq8YMk"
    },
    "modules": [
      {
        "title": "Core language",
        "weeks": "Weeks 1 to 4",
        "items": [
          "Variables, control flow and data structures",
          "Functions and modules",
          "Reading and writing files"
        ],
        "project": "A command-line tool"
      },
      {
        "title": "Applying Python",
        "weeks": "Weeks 5 to 8",
        "items": [
          "Object-oriented basics",
          "Working with web APIs",
          "Automating everyday tasks"
        ],
        "project": "Capstone: an automation script that solves a real problem"
      }
    ],
    "total": 19800
  },
  {
    "slug": "content-writing",
    "name": "Content Writing and Copywriting",
    "short": "Write clearly, persuade honestly and build a portfolio.",
    "weeks": 8,
    "monthly": 9900,
    "schedule": "Mon / Wed, 5:30 to 7:00 PM",
    "summary": "Learn to research, structure and edit articles, and to write copy that gets a reader to act.",
    "audience": "No prior experience required; good English helps.",
    "image": "/images/courses/content-writing.jpg",
    "credit": {
      "name": "Vitaly Gariev",
      "url": "https://unsplash.com/photos/lMScFOdgRNg"
    },
    "modules": [
      {
        "title": "Writing craft",
        "weeks": "Weeks 1 to 4",
        "items": [
          "Research and structure",
          "Editing your own work",
          "Writing for search"
        ],
        "project": "Three edited articles"
      },
      {
        "title": "Copywriting",
        "weeks": "Weeks 5 to 8",
        "items": [
          "Headlines and hooks",
          "Landing page and email copy",
          "Briefs, feedback and working with clients"
        ],
        "project": "Capstone: a portfolio of articles and conversion copy"
      }
    ],
    "total": 19800
  },
  {
    "slug": "social-media-management",
    "name": "Social Media Management",
    "short": "Plan, publish and measure social content for a brand.",
    "weeks": 8,
    "monthly": 9900,
    "schedule": "Tue / Thu, 5:30 to 7:00 PM",
    "summary": "Learn to run a brand's social presence: strategy, content, community and reporting.",
    "audience": "No prior experience required.",
    "image": "/images/courses/social-media-management.jpg",
    "credit": {
      "name": "Jay Openiano",
      "url": "https://unsplash.com/photos/45ocl21g-MQ"
    },
    "modules": [
      {
        "title": "Strategy and content",
        "weeks": "Weeks 1 to 4",
        "items": [
          "Audience and positioning",
          "Content planning and calendars",
          "Creating posts and short video"
        ],
        "project": "A four-week content calendar"
      },
      {
        "title": "Growth and reporting",
        "weeks": "Weeks 5 to 8",
        "items": [
          "Community management",
          "Analytics and reporting",
          "Paid promotion basics"
        ],
        "project": "Capstone: run a real or practice account and report results"
      }
    ],
    "total": 19800
  },
  {
    "slug": "freelancing-remote-work",
    "name": "Freelancing and Remote Work",
    "short": "Position yourself, win clients and deliver professionally.",
    "weeks": 8,
    "monthly": 9900,
    "schedule": "Sat / Sun, 4:00 to 6:00 PM",
    "summary": "Learn the business side of working independently: choosing a service, finding clients, pricing and delivery. We teach the process; we do not promise income.",
    "audience": "Best alongside a skill you already have or are learning.",
    "image": "/images/courses/freelancing-remote-work.jpg",
    "credit": {
      "name": "Microsoft Copilot",
      "url": "https://unsplash.com/photos/rIPVJ6dMOPI"
    },
    "modules": [
      {
        "title": "Positioning and profile",
        "weeks": "Weeks 1 to 4",
        "items": [
          "Choosing a service and niche",
          "Building a portfolio",
          "Marketplace and LinkedIn profiles"
        ],
        "project": "A complete, live professional profile"
      },
      {
        "title": "Winning and delivering work",
        "weeks": "Weeks 5 to 8",
        "items": [
          "Writing proposals",
          "Pricing and contracts",
          "Communication, invoicing and time management"
        ],
        "project": "Capstone: three tailored proposals and a client-ready delivery process"
      }
    ],
    "total": 19800
  },
  {
    "slug": "wordpress-development",
    "name": "WordPress Development",
    "short": "Build, customise and maintain WordPress sites for clients.",
    "weeks": 8,
    "monthly": 9900,
    "schedule": "Mon / Wed, 7:00 to 8:30 PM",
    "summary": "Learn to set up and customise WordPress sites, add shops and keep them fast and secure.",
    "audience": "No prior experience required.",
    "image": "/images/courses/wordpress-development.jpg",
    "credit": {
      "name": "Deng Xiang",
      "url": "https://unsplash.com/photos/YBtAJPcvc4Y"
    },
    "modules": [
      {
        "title": "Build",
        "weeks": "Weeks 1 to 4",
        "items": [
          "Hosting and installation",
          "Themes, blocks and page builders",
          "Plugins and forms"
        ],
        "project": "A multi-page business site"
      },
      {
        "title": "Extend and maintain",
        "weeks": "Weeks 5 to 8",
        "items": [
          "WooCommerce basics",
          "Speed, security and backups",
          "Handing a site over to a client"
        ],
        "project": "Capstone: a client-style site with a small online shop"
      }
    ],
    "total": 19800
  },
];

export const courseImage = (c: Course) => c.image ?? `/images/course-${c.slug}.svg`;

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
