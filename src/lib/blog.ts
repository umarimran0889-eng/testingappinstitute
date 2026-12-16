export type Post = {
  slug: string;
  courseSlug: string;
  title: string;
  excerpt: string;
  date: string;
  readMinutes: number;
  body: string[];
  takeaways: string[];
};

export const posts: Post[] = [
  {
    "slug": "how-to-start-learning-applied-ai-without-a-maths-degree",
    "courseSlug": "applied-ai",
    "title": "How to start learning applied AI without a maths degree",
    "excerpt": "Applied AI is built on skills you can learn in order. Here is a sensible path from Python to a deployed project.",
    "date": "2026-11-02",
    "readMinutes": 2,
    "body": [
      "Many people assume AI is only for those with advanced mathematics. For applied work, where you build useful products with existing models, the maths you need is smaller than you think and you can pick it up as you go.",
      "A sensible order is Python first, then working with data, then classic machine learning, and only then generative AI. Each step gives you vocabulary for the next. Skipping ahead to chatbots is tempting but leaves gaps when something breaks.",
      "The most important habit is building. Choose a small problem you care about, collect a little data, try a model, and measure whether it works. Evaluation is where real understanding develops.",
      "Finally, ship something. A deployed demo that others can try teaches you more about reliability, cost and failure than any tutorial."
    ],
    "takeaways": [
      "Learn Python before models",
      "Build small projects early",
      "Measure results, not just outputs",
      "Deploy at least one thing"
    ]
  },
  {
    "slug": "frontend-backend-full-stack-what-each-really-means",
    "courseSlug": "full-stack",
    "title": "Frontend, backend, full stack: what each really means",
    "excerpt": "A plain explanation of the layers of a web application and why learning them together helps.",
    "date": "2026-11-04",
    "readMinutes": 2,
    "body": [
      "A web application has a part you see and a part you do not. The frontend is what runs in the browser: layout, interaction and the feel of the product. The backend runs on a server, handling accounts, rules and data.",
      "Full stack simply means you can work on both. That does not mean knowing everything. It means understanding how a click in the browser becomes a request, how the server answers, and how data is stored.",
      "Learning the layers together has a practical benefit: you stop treating the other side as a black box. Bugs become easier to locate and decisions easier to make.",
      "Start with HTML, CSS and JavaScript, add a framework such as React, then build a small API and database behind it."
    ],
    "takeaways": [
      "Frontend is the browser, backend is the server",
      "Full stack means understanding both",
      "Build one app end to end",
      "Deploy it so others can use it"
    ]
  },
  {
    "slug": "seo-paid-ads-or-social-where-should-a-small-business-begin",
    "courseSlug": "digital-marketing",
    "title": "SEO, paid ads or social: where should a small business begin?",
    "excerpt": "Each channel works on a different timescale. Here is how to choose a starting point.",
    "date": "2026-11-06",
    "readMinutes": 2,
    "body": [
      "Small businesses rarely have the budget to do everything. The right first channel depends on how quickly you need results and how much time you can invest.",
      "Search engine optimisation compounds slowly but keeps paying back. Paid ads can bring visitors within days but stop when the budget does. Social media builds familiarity and trust, and rewards consistency.",
      "Before spending anything, be clear about one goal, such as enquiries, bookings or sales, and how you will count it. Without a measurable goal every channel looks like it is working.",
      "A good approach is to fix your website basics, test a small paid budget to learn what people respond to, and use those lessons to guide your content."
    ],
    "takeaways": [
      "Pick one measurable goal",
      "SEO is slow but durable",
      "Paid ads give fast feedback",
      "Use what you learn across channels"
    ]
  },
  {
    "slug": "five-habits-that-make-beginner-designs-look-professional",
    "courseSlug": "graphic-design",
    "title": "Five habits that make beginner designs look professional",
    "excerpt": "You do not need expensive tools. You need a handful of habits that show up in every good layout.",
    "date": "2026-11-08",
    "readMinutes": 2,
    "body": [
      "Beginner designs usually look unfinished for the same few reasons, and all of them are fixable with practice rather than talent.",
      "Use space generously: crowded layouts feel stressful. Limit yourself to two typefaces and a small palette. Align elements to a clear grid so the eye knows where to go.",
      "Create hierarchy by making the most important thing clearly larger or bolder than the rest. Finally, check contrast, because beautiful text that cannot be read has failed.",
      "Study work you admire and ask why it works. Then recreate it from scratch, which is one of the fastest ways to learn."
    ],
    "takeaways": [
      "Give elements room to breathe",
      "Limit fonts and colours",
      "Align to a grid",
      "Always check contrast"
    ]
  },
  {
    "slug": "what-to-check-before-you-launch-your-first-online-store",
    "courseSlug": "ecommerce",
    "title": "What to check before you launch your first online store",
    "excerpt": "A short pre-launch checklist covering products, payments, shipping and trust.",
    "date": "2026-11-10",
    "readMinutes": 2,
    "body": [
      "Launching a store is less about the website and more about the operation behind it. Before you go live, walk through an order as a customer would.",
      "Confirm that every product has clear photos, honest descriptions and a price that covers costs, including fees and returns. Test checkout with every payment method you offer.",
      "Decide delivery options, costs and timescales in advance, and state them plainly. Customers abandon orders when shipping is a surprise.",
      "Add the pages that build trust: contact details, returns policy and about page. Then place a test order yourself, start to finish."
    ],
    "takeaways": [
      "Price to cover all costs",
      "Test every payment method",
      "Be clear about shipping",
      "Publish a returns policy"
    ]
  },
  {
    "slug": "from-spreadsheet-to-dashboard-a-beginner-s-path-in-data-analytics",
    "courseSlug": "data-analytics",
    "title": "From spreadsheet to dashboard: a beginner's path in data analytics",
    "excerpt": "Analytics is a skill ladder. Here is the order that works for most beginners.",
    "date": "2026-11-12",
    "readMinutes": 2,
    "body": [
      "Data analytics sounds large but starts small: a spreadsheet and a question. The skill is turning that question into something the data can answer.",
      "Begin with spreadsheets, where you can see the data and learn about sorting, filtering and simple formulas. Move to SQL when the data outgrows a sheet; it lets you ask questions of millions of rows.",
      "Then learn to visualise. A good chart answers one question clearly. A dashboard collects several of them for people who need to check progress regularly.",
      "Throughout, practise explaining what you found in plain language. Analysis only has value when someone acts on it."
    ],
    "takeaways": [
      "Start with a clear question",
      "Spreadsheets, then SQL",
      "One chart, one message",
      "Explain findings simply"
    ]
  },
  {
    "slug": "security-basics-everyone-should-know-and-why-they-matter-for-careers",
    "courseSlug": "cybersecurity",
    "title": "Security basics everyone should know, and why they matter for careers",
    "excerpt": "Good security starts with habits. These basics apply to individuals and to the systems you will one day protect.",
    "date": "2026-11-14",
    "readMinutes": 2,
    "body": [
      "Most security incidents begin with ordinary weaknesses: reused passwords, unpatched software and convincing emails. Understanding these is the foundation of the field.",
      "Use a password manager and unique passwords, switch on two-factor authentication and keep devices updated. These steps defeat a large share of everyday attacks.",
      "If you are considering a career in security, learn how networks and operating systems work first. You cannot defend what you do not understand.",
      "Practise only in environments built for it, such as deliberately vulnerable labs, and always within the law and with permission. Ethics is part of the profession."
    ],
    "takeaways": [
      "Unique passwords and two-factor",
      "Keep software updated",
      "Learn networks and Linux first",
      "Practise legally and ethically"
    ]
  },
  {
    "slug": "why-flutter-is-a-good-first-choice-for-mobile-apps",
    "courseSlug": "mobile-app-development",
    "title": "Why Flutter is a good first choice for mobile apps",
    "excerpt": "One codebase can reach Android and iOS. Here is why that helps beginners.",
    "date": "2026-11-16",
    "readMinutes": 2,
    "body": [
      "Building separate apps for each phone platform doubles the learning and the work. Cross-platform tools such as Flutter let you write one app that runs on both.",
      "Flutter uses the Dart language and builds interfaces from widgets, small pieces you combine like building blocks. That model is consistent and easy to reason about.",
      "Its hot reload feature shows your changes almost instantly, which keeps feedback fast while you learn.",
      "Choose a small app idea, such as a habit tracker or expense log, and build it fully, including saving data and handling errors."
    ],
    "takeaways": [
      "One codebase, two platforms",
      "Widgets are building blocks",
      "Fast feedback with hot reload",
      "Finish a small app first"
    ]
  },
  {
    "slug": "ui-vs-ux-what-is-the-difference-and-how-do-they-work-together",
    "courseSlug": "ui-ux-design",
    "title": "UI vs UX: what is the difference and how do they work together?",
    "excerpt": "They are often confused. A clear explanation, with a simple way to practise both.",
    "date": "2026-11-18",
    "readMinutes": 2,
    "body": [
      "UX, or user experience, is about how a product works for people: whether they can find things, complete tasks and feel confident. UI, or user interface, is how it looks and responds.",
      "A beautiful screen can still be confusing, and a clear flow can still look unfinished. Good products need both, and designers often work across the two.",
      "Start with the person, not the screen. Talk to a few users, sketch the steps they take, and only then choose type, colour and spacing.",
      "Test early with simple prototypes. Watching someone struggle with your design for five minutes teaches more than hours of debate."
    ],
    "takeaways": [
      "UX is how it works, UI is how it looks",
      "Start with the user",
      "Prototype and test early",
      "Document the process in a case study"
    ]
  },
  {
    "slug": "what-devops-actually-is-in-plain-language",
    "courseSlug": "cloud-devops",
    "title": "What DevOps actually is, in plain language",
    "excerpt": "DevOps is a way of working, not a job title. Here is what it means day to day.",
    "date": "2026-11-20",
    "readMinutes": 2,
    "body": [
      "DevOps brings together the people who build software and the people who run it, so that changes reach users quickly and safely.",
      "In practice it relies on automation. Code is stored in version control, tested automatically, packaged in containers and deployed by a pipeline, so releases become routine rather than risky events.",
      "Monitoring closes the loop: teams watch how the system behaves and use that to improve it.",
      "To learn it, start with Linux and Git, then containers, then a simple pipeline that deploys a small app to the cloud."
    ],
    "takeaways": [
      "Automate repeatable work",
      "Containers make environments consistent",
      "Pipelines make releases routine",
      "Monitor and improve"
    ]
  },
  {
    "slug": "your-first-python-project-ideas-that-teach-the-right-things",
    "courseSlug": "python-programming",
    "title": "Your first Python project: ideas that teach the right things",
    "excerpt": "Pick a project that is small, useful and slightly uncomfortable. These ideas fit.",
    "date": "2026-11-22",
    "readMinutes": 2,
    "body": [
      "Tutorials teach syntax, but projects teach programming. A good first project is small enough to finish and useful enough that you care.",
      "Try a script that renames files in a folder, a tool that tracks your expenses from a CSV, or a program that fetches the weather from an API and prints a summary.",
      "Each of these forces you to meet real problems: reading input, handling errors and structuring code so you can change it later.",
      "When you get stuck, break the problem into smaller steps and test each one. Learning to debug calmly is the core skill."
    ],
    "takeaways": [
      "Choose something you will use",
      "Keep the first version tiny",
      "Expect errors and learn from them",
      "Improve it step by step"
    ]
  },
  {
    "slug": "how-to-write-a-headline-people-actually-click",
    "courseSlug": "content-writing",
    "title": "How to write a headline people actually click",
    "excerpt": "Headlines decide whether your writing is read. A few reliable principles.",
    "date": "2026-11-24",
    "readMinutes": 2,
    "body": [
      "A headline has one job: to earn the next sentence. The best ones are specific, honest and relevant to the reader's problem.",
      "Say what the reader will get. 'Five checks before you launch a store' beats 'Thoughts on online shops' because it makes a clear promise.",
      "Avoid exaggeration. A headline that overpromises may win a click but loses trust when the article does not deliver.",
      "Write several versions for every piece and pick the clearest. Then read it aloud: if it sounds awkward, simplify it."
    ],
    "takeaways": [
      "Be specific",
      "Promise only what you deliver",
      "Write multiple versions",
      "Read it aloud"
    ]
  },
  {
    "slug": "building-a-simple-four-week-social-media-content-plan",
    "courseSlug": "social-media-management",
    "title": "Building a simple four-week social media content plan",
    "excerpt": "A plan removes daily guesswork. Here is a structure you can adapt.",
    "date": "2026-11-26",
    "readMinutes": 2,
    "body": [
      "Consistency is difficult when you decide what to post each morning. A short plan solves that.",
      "Begin with your audience and one goal. Then choose three or four themes that serve them, such as education, behind the scenes and customer stories.",
      "Map those themes onto a calendar, mixing formats like images, short video and text. Prepare posts in batches so quality does not slip.",
      "At the end of each week, review which posts earned attention and adjust the next week. Treat the plan as a draft you improve."
    ],
    "takeaways": [
      "Define audience and goal",
      "Choose a few content themes",
      "Batch your content",
      "Review weekly"
    ]
  },
  {
    "slug": "writing-a-proposal-that-wins-freelance-work",
    "courseSlug": "freelancing-remote-work",
    "title": "Writing a proposal that wins freelance work",
    "excerpt": "Clients read many proposals. Here is how to make yours easy to say yes to.",
    "date": "2026-11-28",
    "readMinutes": 2,
    "body": [
      "A strong proposal shows that you have understood the client's problem. Many freelancers send generic text and wonder why nobody replies.",
      "Open with the client's goal in your own words. Then outline how you would approach it, what you will deliver and when.",
      "Be clear on price and scope, and say what is not included. Ambiguity causes disputes later.",
      "Keep it short, polite and specific, and include one relevant example from your portfolio. Results vary and no course can promise income, but a clear process improves your chances."
    ],
    "takeaways": [
      "Restate the client's goal",
      "Outline a clear approach",
      "Agree scope and price",
      "Show one relevant example"
    ]
  },
  {
    "slug": "wordpress-for-client-sites-what-to-set-up-on-day-one",
    "courseSlug": "wordpress-development",
    "title": "WordPress for client sites: what to set up on day one",
    "excerpt": "A short checklist for starting a WordPress project the right way.",
    "date": "2026-11-30",
    "readMinutes": 2,
    "body": [
      "WordPress powers a large number of websites, so clients often ask for it. Starting well saves time later.",
      "Choose reliable hosting, install the latest version and use a lightweight, well-maintained theme. Add only the plugins you need, since each one adds weight and risk.",
      "Set up backups and security from the start, including strong admin passwords and automatic updates where suitable.",
      "Finally, plan the handover: show the client how to edit content and who to contact for help."
    ],
    "takeaways": [
      "Reliable hosting and a light theme",
      "Fewer, better plugins",
      "Backups and security first",
      "Plan the client handover"
    ]
  }
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
export const postsForCourse = (courseSlug: string) => posts.filter((p) => p.courseSlug === courseSlug);
