// ============================================================
// portfolioData.js — ALL content for the portfolio lives here.
// Components only read from this file.
// ============================================================

export const personalInfo = {
  name: "Deepa Naik",
  brandName: "Deepa Naik",          // used for the big hero / footer typography
  role: "Data Analyst",             // first word = bold, rest = light italic in the hero
  city: "Kalaburagi, India",
  phone: "8884203595",
  email: "deepanaik312@gmail.com",
};

export const academy = {
  name: "TAP Academy",
  url: "https://thetapacademy.com/",
};

export const socialLinks = {
  instagram: "",
  youtube: "",
  linkedin: "https://www.linkedin.com/in/deepa-naik-61314123a/",
  github: "https://github.com/deepanaik984",
};

export const heroContent = {
  finalWord: "PORTFOLIO",           // the word the big text scrambles into
  ctaLabel: "Contact",
};

export const aboutContent = {
  heading: "Intro",
  greeting: "Hey, I'm Deepa.",
  paragraph:
    "I am an enthusiastic and dedicated aspiring Data Analyst with a keen interest in data exploration, problem-solving, and discovering meaningful insights from data. I am developing my skills in Excel, SQL, Python (NumPy, Pandas), Statistics, and Power BI through structured learning, hands-on practice, and the placement training program at TAP Academy. As a fresher, I am looking forward to applying my knowledge to real-world projects and growing as a Data Analyst.",
  highlights: ["Python (NumPy, Pandas)", "SQL", "Excel", "Statistics", "Power BI"],
};

// Optional self-introduction video — leave youtubeUrl empty to hide this section.
export const introVideo = {
  badge: "Meet Me",
  heading: "Watch My Introduction",
  description: "A quick hello and overview of my journey into data analytics.",
  youtubeUrl: "https://youtube.com/shorts/zBwu_TzFrdA?feature=share",
};

export const skillRows = [
  { label: "Programming", items: ["Python"] },
  { label: "Databases", items: ["SQL"] },
  { label: "Tools", items: ["Excel", "Power BI", "Statistics"] },
];

export const servicesContent = {
  headingLines: ["WHAT I", "CAN DO"],
  items: [
    {
      title: "DATA ANALYSIS & EXPLORATION",
      description:
        "I clean, filter, and explore raw datasets to surface trends, anomalies, and clear business insights using Python and Excel.",
      capabilities: [
        "Data cleaning and missing-value handling",
        "Exploratory data analysis with Python (NumPy, Pandas)",
        "Filtering and structuring datasets in Excel",
        "KPI calculation and trend discovery",
        "Actionable summary reporting",
      ],
      cta: { label: "VIEW PROJECTS", href: "#projects" },
    },
    {
      title: "SQL & DATABASE QUERYING",
      description:
        "I write structured SQL queries to retrieve, join, aggregate, and validate metrics directly from relational databases.",
      capabilities: [
        "MySQL querying and aggregations",
        "Multi-table joins and subqueries",
        "Revenue, order, and retention metrics",
        "Data validation and consistency checks",
      ],
    },
    {
      title: "DASHBOARDS & DATA VISUALIZATION",
      description:
        "I design interactive Power BI reports and clear charts using Power Query, DAX, data modeling, and Matplotlib.",
      capabilities: [
        "Interactive Power BI Desktop reports and slicers",
        "Data transformation with Power Query",
        "DAX measures and calculated columns",
        "Calendar tables and time-based data modelling",
        "Clear analytical charts using Matplotlib",
      ],
    },
    {
      title: "STATISTICAL & BUSINESS INSIGHTS",
      description:
        "I apply statistics and KPI tracking to test assumptions, identify key drivers, and translate findings into practical recommendations.",
      capabilities: [
        "Descriptive statistics and pattern analysis",
        "Threshold and sensitivity comparisons",
        "Early-warning indicator identification",
        "Profitability, discount, and cost analysis",
        "Clear documentation of findings and limits",
      ],
    },
  ],
};

// Words wrapped in *asterisks* are shown as light italic serif in gray.
export const projectsContent = {
  headingMain: "Selected",
  headingAccent: "work",
  description:
    "Hands-on analytics projects transforming raw datasets into clear metrics, visual stories, and practical business recommendations.",
  readMore: { label: "Read More", href: "#projects" },
  items: [
    {
      id: "project-1",
      number: "01",
      title: ["E-COMMERCE", "*sales* ANALYSIS"],
      description:
        "Cleans and filters order data to count only completed deliveries, then computes total revenue, order volume, and average order value across months, categories, states, delivery speed, payment methods, and repeat customers. Combines Python (Pandas, Matplotlib) charts with matching MySQL queries to deliver practical recommendations such as preparing for the November peak, improving delivery, and boosting repeat purchases.",
      liveUrl: "",
      githubUrl: "https://github.com/deepanaik984/ecommerce-sales-analysis",
    },
    {
      id: "project-2",
      number: "02",
      title: ["STUDENT", "*performance* ANALYSIS"],
      description:
        "Audits data quality in Python (Pandas, Matplotlib)—spotting 38 students with zero final marks and zero absences—before analysing 357 students against a pass mark of 10+ (with threshold testing). Shows a 67% pass rate, links past failures strongly to lower scores (11.9 vs. 8.3 average), identifies early-warning risk from period-one marks (34% vs. 92% pass rate), and clearly documents scope and limitations.",
      liveUrl: "",
      githubUrl: "https://github.com/deepanaik984/student-performance-analysis",
    },
    {
      id: "project-3",
      number: "03",
      title: ["RESTAURANT", "*profitability* ANALYTICS"],
      description:
        "An interactive Power BI report analysing 1,490 restaurant orders to investigate why contribution profit declined despite rising order volume. Covers Executive Overview, Profitability Investigation, and Menu & Operations using Power BI Desktop, Power Query, DAX measures, and a Calendar table to guide discounting, channel mix, pricing, and cost recommendations.",
      liveUrl: "",
      githubUrl: "https://github.com/deepanaik984/restaurant-analytics-powerbi",
    },
  ],
};

export const contactContent = {
  heading: "Get in touch",
  followLabel: "Follow us",
};

export const footerContent = {
  connectLabel: "Connect with me",
  navLinks: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#projects" },
  ],
  ctaHeading: "Let's build something",
  ctaText: "Open for data analyst roles, internships, and collaborations.",
  ctaLabel: "Get in touch",
};

// EmailJS — values come from .env.local (variables must start with VITE_)
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};
