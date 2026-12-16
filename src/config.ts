export const siteConfig = {
  name: "Mashroor Newaz",
  title: "Software Engineer · ML & AI",
  description: "Portfolio website of Mashroor Newaz",
  accentColor: "#1d4ed8",
  social: {
    email: "mashroornewaz37@gmail.com",
    linkedin: "https://www.linkedin.com/in/mashroornewaz/",
    github: "https://github.com/Mash378",
  },
  aboutMe:
    "Hi, I’m Mashroor Newaz, a recent Computer Science graduate from the University of Florida. I enjoy creating software and understanding the computer science principles that make it work.",
  skills: ["Python", "C/C++", "Javascript", "React", "Node.js", "PostgreSQL", "MongoDB", "FastAPI", "scikit-learn", "Docker"],
  projects: [
    {
      name: "Mindful Moves",
      description:
        "An AI-powered chess platform that enables users to play against multiple LLM-powered opponents.",
      link: "https://github.com/Mash378/MindfulMoves",
      skills: ["Python", "FastAPI", "Github Actions", "REST APIs", "Data Engineering"]
    },
    {
      name: "DoorDash Delivery",
      description:
        "Developed and deployed an end-to-end ML pipeline using XGBoost, performing feature engineering, model evaluation with MAE, and serving predictions through a Gradio interface hosted on Hugging Face Spaces.",
      link: "https://huggingface.co/spaces/Mash37/DoorDash_Delivery_time_predictor",
      skills: ["Python", "Feature Engineering & Regression Modeling", "Hugging Face"],
    },
    {
      name: "Reel Rivals",
      description:
        "Cross-platform social media mobile application built with React Native and TypeScript, featuring secure authentication and intuitive UI design.",
      link: "https://github.com/Mash378/Social-Media",
      skills: ["React Native", "JavaScript", "Node.js", "AWS"],
    },
    {
      name: "Peer-to-Peer File Sharing Network",
      description:
        "Built a peer-to-peer file-sharing application in Python, implementing decentralized networking, peer discovery, and direct file exchange without a central server.",
      link: "https://github.com/Mash378/Peer2Peer-Network",
      skills: ["Python", "Distributed System Design", "Network Programming"],
    },
  ],
  experience: [
    {
      company: "Dept. of Geography, University of Florida",
      title: "Research Assistant",
      dateRange: "May 2025 - August 2026",
      bullets: [
        "Modified DeepMind’s GenCast to run on NVIDIA GPUs (JAX with CUDA 12) on UF’s HiPerGator cluster, enabling ensemble forecasting for the lab.",
        "Automated collection and cleaning of ERA5 reanalysis and NASA IMERG satellite data, resolving mismatched grid and coordinate conventions and regridding to the model’s resolution.",
        "Verified forecasts of the July 2025 Texas flood against satellite observations, achieving a fractional skill score of 0.88 and detecting 79% of rain events."
      ]
    },
    {
      company: "Bideshi",
      title: "Software Developer Intern",
      dateRange: "July 2025 - September 2025",
      bullets: [
        "Built and shipped responsive article page templates (Liquid, HTML, CSS), scaling site traffic to 7.6K monthly sessions, a 215% increase, during internship.",
        "mplemented Google OAuth login and an email-capture flow, adding ˜75 newsletter sign-ups per month and reducing password-reset requests.",
        "Integrated a third-party reviews API into product pages by customizing template, displaying ratings on products.",
      ],
    },
    {
      company: "Miami Dade College",
      title: "Research Assistant",
      dateRange: "May 2023 - Oct 2023",
      bullets: [
        "Analyzed 100K+ 311 service request records using statistical analysis and Tableau visualization to identify trends by location, priority, and completion status",
        "Built a classification model (92% accuracy) using regression to predict goal achievement by zip code and issue type",
        "Reduced model overfitting by 20\% through fine-tuning and application of regularization techniques",
      ],
    },
    {
      company: "ACHIEVEMOR",
      title: "Software Engineering Intern",
      dateRange: "May 2023 - Aug 2023",
      bullets: [
        "Automated extraction of data from 5 sport websites using Selenium, reducing manual input by 90%.",
        "Designed a SQLite schema and loaded 20K+ records, improving query time and reliability through indexing.",
        "Built a Flask backend serving JSON to a dynamic navigation component, reducing page load time by 15%"
      ]
    },
  ],
  education: [
    {
      school: "University of Florida",
      degree: "Bachelor of Science in Computer Science",
      dateRange: "2024 - 2026",
      achievements: [
        "Dean's List",
        "Wayne H. Chen Memorial Scholar",
      ],
    },
    {
      school: "Miami Dade College",
      degree: "Associate of Arts in Computer Science",
      dateRange: "2022 - 2023",
      achievements: [
        "Graduated Magna Cum Laude with 3.95 GPA",
        "Dean's List all semesters",
        "Participited in NASA Space Apps Challenge 2023",
      ],
    },
  ],
};
