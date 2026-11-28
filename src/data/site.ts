export const site = {
  name: "Edgar Flores",
  description:
    "Edgar Flores is a Biomedical Informatics undergraduate at CUNY New York City College of Technology, interested in clinical data, predictive modeling, and systems.",
  hero: {
    status: "Open to 2027 Internships",
    title: "Clinical Data & Systems",
    summary:
      "Biomedical Informatics undergraduate at CUNY New York City College of Technology, working across predictive modeling and Linux infrastructure.",
  },
  links: {
    github: "https://github.com/MyNameIsDylan",
    orcid: null,
    linkedin: "https://www.linkedin.com/in/edgar-flores-larios/",
    email: "edgar.floreslarios35@login.cuny.edu",
  },
  about: {
    heading: "Biomedical data and practical systems.",
    paragraphs: [
      "I study how computational methods can support biomedical research, from exploratory data analysis and predictive modeling to Linux-based infrastructure.",
      "My current work includes a cancer-risk modeling project and a self-managed Proxmox, Docker, and TrueNAS homelab.",
    ],
  },
  education: {
    institution: "CUNY New York City College of Technology",
    location: "Brooklyn, NY",
    dates: "2022–Present",
    degree: "B.S. Biomedical Informatics",
    secondaryFocus: "Minor in Art History & Visual Culture",
    coursework: [
      "Programming for Biologists",
      "Bioinformatics I & II",
      "Computational Genomics",
      "Biomedical Data Analytics I",
      "Bioinformatics Colloquium",
    ],
  },
  certifications: [
    {
      title: "Introduction to SQL I",
      relevance: "Introductory relational database querying.",
      issuer: "DataCamp",
      year: "2025",
    },
    {
      title: "Introduction to Python I",
      relevance: "Foundations of Python programming.",
      issuer: "DataCamp",
      year: "2025",
    },
  ],
  contact: {
    eyebrow: "Get in touch",
    heading: "Let’s connect.",
    summary:
      "Available for research collaborations, engineering discussions, and undergraduate internships.",
    actions: {
      email: "Send an Email",
      linkedin: "Connect on LinkedIn",
      github: "View GitHub Profile",
      orcid: "View ORCID Profile",
    },
  },
} as const;
