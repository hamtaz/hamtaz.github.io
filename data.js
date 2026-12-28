// All page content that repeats. A link with href: null shows as plain text until you add its URL.

export const links = {
  cv: { label: "Download CV", href: null },
  email: { label: "hamzat.tazabaev@gmail.com", href: "mailto:hamzat.tazabaev@gmail.com" },
  github: { label: "GitHub", href: "https://github.com/hamtaz" },
  linkedin: { label: "LinkedIn", href: null },
};

export const featuredProjects = [
  {
    title: "Fall detection with private faces",
    context: "Group project in Machine Vision, autumn 2026",
    text: [
      "A camera-based system that detects when someone falls. Faces are blurred on the NVIDIA Jetson, so people stay anonymous.",
      "My part: training and fine-tuning the model, building the face blur, and writing the project report.",
    ],
    stack: ["Computer vision", "Model training", "NVIDIA Jetson"],
    link: { label: "Read the case study", href: null },
    image: {
      src: "assets/fall-detection.svg",
      alt: "Three figures with pixelated faces: one standing, one falling and one on the floor, marked by a detection frame.",
    },
  },
  {
    title: "Bus delay prediction for Agder",
    context: "Personal project, in progress",
    text: [
      "A service that predicts public transport delays from Entur’s live data, starting with buses in Agder.",
      "The plan: stream live data into a database, train a delay model on it, and serve predictions through a REST API.",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "Redpanda", "LightGBM", "Docker"],
    link: { label: "View code", href: "https://github.com/hamtaz/transit_predictor" },
    image: {
      src: "assets/bus-delay.svg",
      mobileSrc: "assets/bus-delay-mobile.svg",
      alt: "Chart of three bus trips from Arendal to Kristiansand, where the actual times drift behind the schedule.",
    },
  },
];

export const projects = [
  {
    title: "Hand sign recognition",
    context: "Personal project",
    text: "Recognises 12 Naruto hand signs from a webcam in real time. I collected the training data myself, about 150 images per sign.",
    stack: ["Python", "OpenCV", "MediaPipe"],
    link: { label: "View code", href: null },
  },
  {
    title: "Database migration for a Flask app",
    context: "Team DevOps project",
    text: "Moved the database layer from raw SQLite queries to SQLAlchemy, with SQLite in development and PostgreSQL in staging and production. Also wrote functional and end-to-end tests.",
    stack: ["Flask", "SQLAlchemy", "PostgreSQL"],
    link: { label: "View code", href: null },
  },
  {
    title: "PDF summariser for students",
    context: "Personal project",
    text: "Summarises only the pages you pick, such as one chapter, instead of the whole PDF. That keeps token use down.",
    stack: ["Microsoft Azure", "OpenAI API"],
    link: { label: "View code", href: null },
  },
];

export const skills = [
  { area: "Languages", items: ["Python", "C#", "C++", "SQL"] },
  { area: "Backend", items: ["ASP.NET MVC", "Entity Framework", "Flask", "SQLAlchemy"] },
  { area: "Databases", items: ["SQL Server", "PostgreSQL", "SQLite"] },
  { area: "Machine learning", items: ["OpenCV", "MediaPipe", "scikit-learn"] },
  { area: "Mobile", items: ["React Native", "Expo"] },
];

export const background = [
  {
    label: "Expected spring 2028",
    title: "Bachelor in Computer Engineering",
    text: "University of Agder, Grimstad. Specialising in software development.",
  },
  {
    label: "Coursework",
    title: "Machine vision, software architecture, penetration testing",
    text: "Project work in all three during autumn 2026.",
  },
  {
    label: "Aiming for",
    title: "Backend and machine learning roles",
    text: "My background runs from C++ and hardware through full-stack web development to machine learning in Python.",
  },
];
