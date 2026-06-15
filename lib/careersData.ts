export interface Career {
  id: string;
  title: string;
  category: "Technical" | "Non-Technical / Hybrid";
  icon: string;
  shortDescription: string;
  description: string;
  dayInTheLife: string;
  skills: {
    hard: string[];
    soft: string[];
  };
  paths: {
    academic: string;
    bootcampSelfTaught: string;
    transitionPath: string;
  };
  salaryRange: {
    min: string;
    max: string;
    avg: string;
  };
  jobOutlook: {
    growth: string;
    demand: "Moderate" | "High" | "Extremely High";
  };
  matchesQuizTraits: string[]; // Traits matched in the quiz
}

export const careersData: Career[] = [
  {
    id: "frontend-engineer",
    title: "Frontend Engineer",
    category: "Technical",
    icon: "Layout",
    shortDescription: "Creates the visual and interactive parts of websites and web applications that users experience directly.",
    description: "Frontend Engineers (or client-side developers) are responsible for bringing web designs to life. They write code that runs inside web browsers, ensuring interfaces are fast, responsive, visually polished, and highly accessible across all devices and screen sizes.",
    dayInTheLife: "Translating a Figma mockup into interactive React components, tuning performance, optimizing UI render timing, and integrating REST/GraphQL APIs.",
    skills: {
      hard: ["HTML5 & CSS3/Tailwind", "JavaScript (ES6+) & TypeScript", "React.js / Next.js / Vue.js", "State Management (Redux/Zustand)", "Responsive Design & Web Accessibility (WCAG)"],
      soft: ["Visual Empathy", "Collaborative Communication", "Fine Attention to Detail", "Creative Troubleshooting"]
    },
    paths: {
      academic: "Bachelor's in Computer Science, Software Engineering, or Web Design/Interactive Media.",
      bootcampSelfTaught: "Highly viable. Comprehensive web dev bootcamps, building custom responsive portfolios, and contributing to open-source UI libraries.",
      transitionPath: "Graphic Designers, Web Editors, or QA Testers often naturally transition here by learning modern JavaScript frameworks."
    },
    salaryRange: {
      min: "$75,000",
      max: "$165,000",
      avg: "$115,000"
    },
    jobOutlook: {
      growth: "+13% (Faster than average)",
      demand: "High"
    },
    matchesQuizTraits: ["visual", "coding", "logic"]
  },
  {
    id: "backend-engineer",
    title: "Backend Engineer",
    category: "Technical",
    icon: "Database",
    shortDescription: "Architects and maintains the server-side logic, databases, security, and APIs that power applications behind the scenes.",
    description: "Backend Engineers build the backbone of software. They design databases, implement algorithms, structure APIs, and manage server logic to ensure fast database querying, secure user authentication, and overall system scalability and reliability.",
    dayInTheLife: "Designing a schema migration, writing robust API endpoints, optimizing heavy database search queries, and resolving background worker task bottlenecks.",
    skills: {
      hard: ["Node.js / Python / Go / Java", "SQL (PostgreSQL/MySQL) & NoSQL", "RESTful & gRPC API Design", "System Architecture & Caching (Redis)", "Docker & Cloud Services (AWS/GCP)"],
      soft: ["Logical Deduction", "Systemic Thinking", "Patience with Edge Cases", "Clear Technical Communication"]
    },
    paths: {
      academic: "Strong correlation. BS or MS in Computer Science, Software Engineering, or Information Systems.",
      bootcampSelfTaught: "Viable. Mastery of fundamental algorithms, database scaling, API security protocols, and hosting backend projects.",
      transitionPath: "Systems Administrators, Frontend Engineers moving fullstack, or Data Analysts with custom coding skills."
    },
    salaryRange: {
      min: "$85,000",
      max: "$180,000",
      avg: "$125,000"
    },
    jobOutlook: {
      growth: "+15% (Much faster than average)",
      demand: "Extremely High"
    },
    matchesQuizTraits: ["logic", "coding", "systems"]
  },
  {
    id: "cloud-devops-engineer",
    title: "DevOps & Cloud Engineer",
    category: "Technical",
    icon: "Cloud",
    shortDescription: "Bridges software development and systems operations to deploy and maintain resilient cloud infrastructure.",
    description: "DevOps and Cloud Engineers design CI/CD deployment pipelines, build automated cloud infrastructure setups, and monitor system health. They make sure developers can release features quickly, stably, and completely securely.",
    dayInTheLife: "Refining Terraform scripts to provision auto-scaling server clusters, managing container orchestration with Kubernetes, and tuning real-time monitoring graphs.",
    skills: {
      hard: ["Terraform / AWS CloudFormation (IaC)", "Docker & Kubernetes (K8s)", "CI/CD (GitHub Actions/Jenkins)", "Linux Shell Scripting & Python/Go", "Cloud Providers (AWS, GCP, or Azure)"],
      soft: ["Crisis Composure", "Attention to Reliability", "Cross-team Facilitation", "Proactive Problem Solving"]
    },
    paths: {
      academic: "Degree in Computer Science, Network Engineering, or Cloud Computing is helpful but not strict.",
      bootcampSelfTaught: "Somewhat challenging for starters; requires specialized cloud bootcamps, hands-on server configurations, and top cloud certifications (AWS Associate/Professional).",
      transitionPath: "Very common progression for System Administrators, Linux Sysops, or Back-end Engineers wanting to master automated infrastructure."
    },
    salaryRange: {
      min: "$95,000",
      max: "$195,000",
      avg: "$138,000"
    },
    jobOutlook: {
      growth: "+21% (Explosive growth)",
      demand: "Extremely High"
    },
    matchesQuizTraits: ["systems", "logic", "coding"]
  },
  {
    id: "data-scientist",
    title: "Data Scientist & ML Specialist",
    category: "Technical",
    icon: "Brain",
    shortDescription: "Analyzes vast datasets and constructs machine learning models to solve business problems and predict future outcomes.",
    description: "Data Scientists combine mathematics, programming, and domain knowledge to extract valuable patterns from complex datasets. They build machine learning models to recommend content, predict customer behavior, and automate heavy analytical processes.",
    dayInTheLife: "Cleansing raw telemetry data, training predictive models, testing feature weights, and discussing mathematical model insights with product owners.",
    skills: {
      hard: ["Python (Pandas, Scikit-Learn, PyTorch)", "SQL & Big Data Tools (Spark/BigQuery)", "Statistical Modelling & Probability", "Machine Learning Algorithms", "Data Visualization (D3.js, Tableau)"],
      soft: ["Business Intuition", "Storytelling with Data", "Scientific Curiosity", "Detail-oriented Rigor"]
    },
    paths: {
      academic: "Frequently requires academic weight. BS/MS/PhD in Statistics, Mathematics, Data Science, or Economics.",
      bootcampSelfTaught: "Moderately viable if combined with robust portfolio projects doing genuine statistical modeling, Kaggle competition scores, or a strong analytical background.",
      transitionPath: "Data Analysts, Business Intelligence team members, or physical science researchers with statistical scripting backgrounds."
    },
    salaryRange: {
      min: "$90,000",
      max: "$185,000",
      avg: "$130,000"
    },
    jobOutlook: {
      growth: "+35% (Extremely rapid)",
      demand: "Extremely High"
    },
    matchesQuizTraits: ["logic", "analysis", "coding"]
  },
  {
    id: "cybersecurity-analyst",
    title: "Cybersecurity Specialist",
    category: "Technical",
    icon: "ShieldAlert",
    shortDescription: "Protects systems, networks, databases, and digital assets from malicious attacks, breaches, and vulnerabilities.",
    description: "Cybersecurity Specialists are the defenders of modern companies. They analyze security logs, set up firewalls, conduct penetration tests, audit access controls, and respond to cyber incidents in real-time to prevent costly leakages.",
    dayInTheLife: "Running vulnerability scans, analyzing suspicious system alerts, staging cyber attack fire drills, and conducting security awareness workshops.",
    skills: {
      hard: ["Network Security & Firewalls", "Vulnerability Assessment & Pen-Testing", "Linux Commands & Scripting", "SIEM Tools (Splunk, Wireshark)", "Crypto & Security Standards (OWASP)"],
      soft: ["Skeptical Mindset", "High Ethical Standard", "Stress Management", "Detail Vigilance"]
    },
    paths: {
      academic: "BS in Cybersecurity, Computer Networks, or Computer Science. Industry certifications like Security+ or CISSP are heavily valued.",
      bootcampSelfTaught: "Highly practical bootcamps focusing on defensive ops labs, CTF (Capture the Flag) contests, and earning fundamental certifications.",
      transitionPath: "Network Administration or Helpdesk IT roles are classic launchpads into dedicated security teams."
    },
    salaryRange: {
      min: "$80,000",
      max: "$170,000",
      avg: "$120,000"
    },
    jobOutlook: {
      growth: "+32% (Tremendous demand)",
      demand: "Extremely High"
    },
    matchesQuizTraits: ["systems", "analysis", "logic"]
  },
  {
    id: "product-manager",
    title: "Product Manager (PM)",
    category: "Non-Technical / Hybrid",
    icon: "Compass",
    shortDescription: "Defines the 'Why', 'What', and 'When' of a product, guiding cross-functional teams to build the right solutions.",
    description: "Product Managers lie at the intersection of business, technology, and user experience. They don't write code directly but define a product's strategic roadmap, coordinate between engineering, marketing, and design, and measure feature success based on business goals and user feedback.",
    dayInTheLife: "Interviewer-style user research calls, drafting feature specification PRDs, aligning stakeholders on roadmap priorities, and analyzing Product KPIs.",
    skills: {
      hard: ["Product Roadmap Strategy", "User Research & PRD Writing", "Data Analytics (SQL/Mixpanel)", "Agile / Scrum Methodologies", "Basic Tech Literacy (API concepts, Cloud)"],
      soft: ["Influence Without Authority", "Strong Empathy & Listening", "Prioritization Alignment", "Exceptional Communication"]
    },
    paths: {
      academic: "Degrees in Business (MBA), Computer Science, Cognitive Science, or Communications are common.",
      bootcampSelfTaught: "Product Management bootcamps teach PRD writing and agile logic, but a strong portfolio demonstrating independent problem-solving (e.g. side projects, case studies) is more essential.",
      transitionPath: "Highly popular destination for Software Engineers, UX Designers, Customer Support Leads, or Business Analysts looking for broader strategic ownership."
    },
    salaryRange: {
      min: "$90,000",
      max: "$180,000",
      avg: "$132,000"
    },
    jobOutlook: {
      growth: "+10% (Steady and key)",
      demand: "High"
    },
    matchesQuizTraits: ["people", "analysis", "organization"]
  },
  {
    id: "ux-ui-designer",
    title: "Product Designer (UX/UI)",
    category: "Non-Technical / Hybrid",
    icon: "Paintbrush",
    shortDescription: "Researches user behaviors and crafts intuitive, beautiful visual layouts and interactive journeys for software products.",
    description: "Product Designers are advocates for final users. They research how people interact with technology, map out smooth navigation flows, create wireframes, and build high-fidelity interactive visual interfaces that feel delightful and effortless to navigate.",
    dayInTheLife: "Conducting visual teardowns, drawing structural layout wireframes in Figma, testing interaction models with real users, and handing off pixel-precise components to UI devs.",
    skills: {
      hard: ["Figma & Adobe Tools", "User Interface (UI) Visual Design", "Interaction Design & Wireframing", "User Research & Usability Testing", "Design Systems Construction"],
      soft: ["Deep Empathy", "Creative Ideation", "Verbal Design Justification", "Constructive Feedback Integration"]
    },
    paths: {
      academic: "Degrees in Human-Computer Interaction (HCI), Graphic Design, Psychology, or Fine arts.",
      bootcampSelfTaught: "Excellent playground. Developing high-fidelity spec projects in Figma, re-designing confusing interfaces, documenting case-scenario case studies in a web portfolio.",
      transitionPath: "Graphic Designers, Front-End Developers, or Customer Support Officers often transition seamlessly via UX design coursework."
    },
    salaryRange: {
      min: "$70,000",
      max: "$155,000",
      avg: "$108,000"
    },
    jobOutlook: {
      growth: "+16% (Very high)",
      demand: "High"
    },
    matchesQuizTraits: ["visual", "people", "analysis"]
  },
  {
    id: "developer-advocate",
    title: "Developer Relations / Advocate",
    category: "Non-Technical / Hybrid",
    icon: "Megaphone",
    shortDescription: "Champions developers' needs to internal product teams while educating and inspiring external communities about a technical tool.",
    description: "Developer Advocates (DevRel) are a special breed of hybrid engineers. They write sample code, speak at technical conferences, produce tutorials, and help building active online communities. They collect real feedback from outside developers to make internal products better.",
    dayInTheLife: "Coding a demo application using their company's API, recording a fast tutorial video, responding to developer complaints on Discord/GitHub, and writing dev-focused blogs.",
    skills: {
      hard: ["Coding Proficiency (JS/Python/etc.)", "Developer API Integrations", "Writing Technical Blogs/Tutorials", "Public Speaking & Event Hosting", "Active Social Platforms Mastery"],
      soft: ["Outgoing Empathy", "Enthusiastic Communicator", "Community Mediation", "Inclusive Mindset"]
    },
    paths: {
      academic: "Computer Science background or technical degree helps significantly due to coding demands, but communication weights equally.",
      bootcampSelfTaught: "Viable. Strong writing, showing a friendly social media presence, coding intermediate demo apps, and helping peers in forums.",
      transitionPath: "Software Engineers who love writing, speaking, and teaching, or Technical Writers who enjoy public presentations."
    },
    salaryRange: {
      min: "$85,000",
      max: "$175,000",
      avg: "$122,000"
    },
    jobOutlook: {
      growth: "+14% (Fast-growing niche)",
      demand: "High"
    },
    matchesQuizTraits: ["people", "coding", "visual"]
  },
  {
    id: "scrum-master",
    title: "Scrum Master & PMO Specialist",
    category: "Non-Technical / Hybrid",
    icon: "Users",
    shortDescription: "Facilitates team agility, clears workplace roadblock, and coaches engineers on efficient project workflows.",
    description: "Scrum Masters are facilitators rather than supervisors. They run standard meetings (Standups, Retrospectives, Planning), eliminate operational blockages (inter-team dependencies or vague requirements), and keep engineers executing smoothly without burnout.",
    dayInTheLife: "Hosting daily standups, identifying cross-team workflow blockages in Jira, aligning story estimates with creators, and running continuous sprint retro games.",
    skills: {
      hard: ["Agile/Scrum Frameworks", "Jira & Confluence Management", "Sprint Metrics & Velocity Tracking", "Project Lifecycle Coordination"],
      soft: ["Conflict Resolution", "Servant Leadership", "Organizational Clarity", "Active Mediation"]
    },
    paths: {
      academic: "Business Administration, Project Management, or IT Management degrees. Certified Scrum Master (CSM) is standard.",
      bootcampSelfTaught: "Moderately viable through self-study, acquiring official CSM certifications, and mastering remote task boards like Jira/Trello.",
      transitionPath: "Team Leads, Executive Assistants, QA Analysts, or HR staff often transition smoothly into Scrum due to high relational skills."
    },
    salaryRange: {
      min: "$75,000",
      max: "$150,000",
      avg: "$105,000"
    },
    jobOutlook: {
      growth: "+9% (Steady requirement)",
      demand: "Moderate"
    },
    matchesQuizTraits: ["organization", "people", "systems"]
  },
  {
    id: "technical-writer",
    title: "Technical Writer",
    category: "Non-Technical / Hybrid",
    icon: "FileText",
    shortDescription: "Converts complex technical details and architectures into clear, concise, and helpful manuals, guides, and API documents.",
    description: "Technical Writers translate codebases and product features into actionable literature. They write installation docs, developer API references, and consumer user guides, enabling developers or customers to master sophisticated technological suites easily.",
    dayInTheLife: "Interviewing developers about how an SDK functions, testing API calls themselves to verify instructions, and writing user guides in Markdown.",
    skills: {
      hard: ["Markdown & Git Workflows", "API Testing (Postman/Curl)", "Structural Writing Frameworks", "Basic Code Comprehension (JSON/Scripting)"],
      soft: ["Exceptional Explanatory Writing", "High Patient Inquiry", "Inquisitive Researching", "Audience Adaptability"]
    },
    paths: {
      academic: "Degrees in English, Communications, Computer Science, or Technical Writing are highly relevant.",
      bootcampSelfTaught: "Creating spec API documentation samples, assembling high-quality GitHub README structures, and polishing open-source documentation.",
      transitionPath: "Seniors in Customer Support, QA automation team members, or software engineers who prefer explaining logic rather than writing production deployments."
    },
    salaryRange: {
      min: "$65,000",
      max: "$130,000",
      avg: "$92,000"
    },
    jobOutlook: {
      growth: "+8% (Solid need)",
      demand: "Moderate"
    },
    matchesQuizTraits: ["analysis", "organization", "logic"]
  },
  {
    id: "tech-sales-executive",
    title: "Tech Sales (Account Executive)",
    category: "Non-Technical / Hybrid",
    icon: "TrendingUp",
    shortDescription: "Identifies target organizations, presents customized SaaS/Cloud demos, and closes enterprise technology contracts.",
    description: "Tech Sales professionals connect tech companies with their clients. They don't write software, but must understand it deeply to describe architecture values, map client business issues to functional product modules, and handle enterprise pricing negotiations.",
    dayInTheLife: "Qualifying digital inbound leads, hosting live demonstration slide meetings, tackling objections with architectural security sheets, and writing strategic deal templates.",
    skills: {
      hard: ["CRM Platforms (Salesforce)", "SaaS Technology Ecosystems", "Strategic Negotiation Method", "Business ROI Modeling"],
      soft: ["Active Empathetic Listening", "Rejection Resilience", "Persuasive Presentation", "Self-Motivated Drive"]
    },
    paths: {
      academic: "Degrees in Business Administration, Marketing, Communications, or Finance are popular.",
      bootcampSelfTaught: "Tech sales specialized bootcamps exist, but developing exceptional verbal fluency, presentation style, and persistence is the primary key.",
      transitionPath: "Former teachers, helpdesk assistants, account managers, or retail specialists translate extremely well thanks to outstanding high-contact sales backgrounds."
    },
    salaryRange: {
      min: "$60,000 (Base) + Commissions",
      max: "$250,000+ (uncapped)",
      avg: "$135,000 (OTE)"
    },
    jobOutlook: {
      growth: "+10% (Strongly linked to tech market)",
      demand: "High"
    },
    matchesQuizTraits: ["people", "organization", "analysis"]
  }
];

export const quizQuestions = [
  {
    id: 1,
    question: "When approaching a challenging problem, what is your preferred approach?",
    options: [
      { text: "Break it down logically and write logical/mathematical steps to solve it", trait: "logic" },
      { text: "Sketch a visual diagram or look at how the design affects the interaction", trait: "visual" },
      { text: "Gather people together to talk, understand perspectives, and negotiate", trait: "people" },
      { text: "Organize tasks, map a clear step-by-step timeline, and delegate", trait: "organization" }
    ]
  },
  {
    id: 2,
    question: "What kind of projects or outcomes excite you most?",
    options: [
      { text: "Building robust databases, server architecture, or cloud networks", trait: "systems" },
      { text: "Creating spectacular visual designs, animations, or user-friendly apps", trait: "visual" },
      { text: "Conducting data experiments, analyzing charts, and extracting deep trends", trait: "analysis" },
      { text: "Launching features, coordinating launch events, and driving customer value", trait: "people" }
    ]
  },
  {
    id: 3,
    question: "How do you feel about writing computer code?",
    options: [
      { text: "I love it / I want to master coding languages day-to-day", trait: "coding" },
      { text: "I prefer visual designs and flows, coding is secondary or optional", trait: "visual" },
      { text: "I prefer working on strategic ideas, business goals, or coordination over code", trait: "organization" },
      { text: "I don't mind reading it, but my real power is talking with humans", trait: "people" }
    ]
  },
  {
    id: 4,
    question: "Which office activity sounds the most rewarding to you?",
    options: [
      { text: "Hunting down system vulnerabilities, server bottlenecks, or code bugs", trait: "systems" },
      { text: "Designing wireframes, choosing colors, and making interactive prototypes", trait: "visual" },
      { text: "Leading team synchronization meetings, resolving work blocks, and unsticking tasks", trait: "organization" },
      { text: "Connecting with clients, demoing complex software, or helping customers succeed", trait: "people" }
    ]
  },
  {
    id: 5,
    question: "How do you prefer to analyze and communicate information?",
    options: [
      { text: "Using spreadsheets, SQL databases, and statistical calculations", trait: "analysis" },
      { text: "Writing clear explanation manuals, README guides, or tutorials", trait: "organization" },
      { text: "Presenting stories, sharing video tutorials, speaking on stages, or advocating online", trait: "people" },
      { text: "Writing raw, clean code files and looking at log files directly", trait: "coding" }
    ]
  }
];
