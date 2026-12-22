const navLinks = [
  { name: "About", link: "#about" },
  { name: "Projects", link: "#work" },
  { name: "Experience", link: "#experience" },
  { name: "Stack", link: "#skills" },
  { name: "Contact", link: "#contact" },
];

const counterItems = [
  { value: 400, suffix: "+", label: "Transactions processed daily" },
  { value: 50, suffix: "+", label: "Brands supported in production" },
  { value: 30, suffix: "%", label: "Runtime reduction through caching" },
  { value: 3, suffix: "+", label: "Featured engineering projects" },
];

const abilities = [
  {
    imgPath: "/images/seo.png",
    title: "Backend engineering",
    desc: "Python APIs, data modelling, SQL databases, integrations, and practical service design.",
  },
  {
    imgPath: "/images/chat.png",
    title: "Systems thinking",
    desc: "Linux, Docker, networking, queues, observability, and understanding what happens under the hood.",
  },
  {
    imgPath: "/images/time.png",
    title: "Reliable automation",
    desc: "Turning messy operational workflows into traceable, validated systems that handle real-world volume.",
  },
];

const techStackIcons = [
  {
    name: "Python",
    modelPath: "/models/python-transformed.glb",
    scale: 0.8,
    rotation: [0, 0, 0],
  },
  {
    name: "React",
    modelPath: "/models/react_logo-transformed.glb",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    name: "JavaScript",
    modelPath: "/models/node-transformed.glb",
    scale: 5,
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    name: "Three.js",
    modelPath: "/models/three.js-transformed.glb",
    scale: 0.05,
    rotation: [0, 0, 0],
  },
  {
    name: "Git & Linux",
    modelPath: "/models/git-svg-transformed.glb",
    scale: 0.05,
    rotation: [0, -Math.PI / 4, 0],
  },
];

const expCards = [
  {
    review: "Built and maintained production automation and integrations for financial operations.",
    imgPath: "/images/exp1.png",
    logoPath: "/images/logo1.png",
    title: "Software Engineer · Financial Systems — STGI",
    date: "August 2025 — August 2026",
    responsibilities: [
      "Built cash-posting workflows that ingested bank PDF/CSV and SFTP data, reconciled transactions, and posted verified entries to Sage Intacct through its SOAP API.",
      "Supported 400+ daily transactions across 50+ brands, with validation and reconciliation steps designed to catch mismatches before posting.",
      "Developed invoice intake workflows using email, document extraction, human validation, and configurable Sage Intacct posting.",
      "Improved processing runtime by around 30% through caching and workflow optimisation; also worked with ServiceTitan, JPMorgan SFTP, and Databricks data.",
    ],
  },
  {
    review: "Developed and deployed a Django-based client website and worked across the application and deployment stack.",
    imgPath: "/images/exp2.png",
    logoPath: "/images/logo2.png",
    title: "Software Developer Intern · Makes360",
    date: "February 2023 — August 2023",
    responsibilities: [
      "Built client-facing web features using Django and Bootstrap.",
      "Worked with PostgreSQL and application deployment on DigitalOcean, including Gunicorn/WSGI configuration on a Fedora environment.",
      "Integrated PayU SDK payment functionality and supported application maintenance.",
    ],
  },
];

export {
  abilities,
  counterItems,
  expCards,
  navLinks,
  techStackIcons,
};
