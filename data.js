// All page content that repeats. A link with href: null shows as plain text until you add its URL.

const links = {
  cv: { label: "View CV", href: "assets/Hamzat_Tazabaev_CV.pdf" },
  email: { label: "hamzat.tazabaev@gmail.com", href: "mailto:hamzat.tazabaev@gmail.com" },
  github: { label: "GitHub", href: "https://github.com/hamtaz" },
  linkedin: { label: "LinkedIn", href: "https://www.linkedin.com/in/hamzat-tazabaev-09b652397" },
};

const featuredProjects = [
  {
    title: "Detecting falls without showing faces",
    context: "Team of four, Machine Vision course, autumn 2026",
    text: [
      {
        label: "The problem",
        body: "Someone who falls at home alone can lie on the floor for a long time before anyone notices. Our camera system detects the fall on an NVIDIA Jetson Nano and alerts a caregiver’s phone. No video is stored or sent.",
      },
      {
        label: "My part",
        body: "I wrote the face blur in Python and OpenCV and set up the camera on the Jetson. I also took part in the team’s decisions on how to tune the movement features behind the classifier.",
      },
    ],
    result: {
      value: "16 of 17",
      label: "staged falls detected in a room the model had never seen. In the one it missed, the person was partly outside the picture.",
    },
    stack: ["Python", "OpenCV", "YOLO", "scikit-learn", "NVIDIA Jetson"],
    link: { label: "Read the project report (PDF)", href: "assets/IKT213_Project_report.pdf" },
    visual: "falls",
  },
  {
    title: "Predicting late buses in Agder",
    context: "Personal project, in progress",
    text: [
      {
        label: "The problem",
        body: "A timetable tells you when the bus should come, not when it will. I wanted to see how much closer a model could get using a year of real traffic data from Entur.",
      },
      {
        label: "What I built",
        body: "A pipeline that processed 36 million rows, a delay model, and a REST API with a trip planner on top. Tests run in CI, and Docker starts it all in three commands. The model also beats a historical-median baseline, by 3.3%.",
      },
    ],
    result: { value: "Half the error", label: "of the timetable. This is how far off each one is on average, drawn to scale." },
    stack: ["Python", "PostgreSQL", "LightGBM", "FastAPI", "Docker"],
    link: { label: "View the code on GitHub", href: "https://github.com/hamtaz/transit_predictor" },
    visual: "buses",
  },
];

const projects = [
  {
    title: "Moving a Flask app from raw SQL to an ORM",
    context: "Team project, DevOps course (IKT206)",
    text: "I moved the database layer from raw SQLite queries to SQLAlchemy, with SQLite in development and PostgreSQL in staging and production. I also wrote functional and end-to-end tests.",
    stack: ["Flask", "SQLAlchemy", "PostgreSQL"],
  },
];

const skills = [
  { area: "Programming", items: ["Python", "C#", "C++", "SQL"] },
  { area: "Backend", items: ["ASP.NET MVC", "Entity Framework", "Flask", "FastAPI", "SQLAlchemy"] },
  { area: "Databases", items: ["SQL Server", "PostgreSQL", "SQLite"] },
  { area: "Machine learning", items: ["OpenCV", "MediaPipe", "scikit-learn", "LightGBM"] },
  { area: "Mobile", items: ["React Native", "Expo"] },
  { area: "Tools", items: ["Docker", "Git", "Jupyter", "LaTeX"] },
];

const background = [
  {
    label: "Expected spring 2028",
    title: "Bachelor in Computer Engineering",
    text: "University of Agder, Grimstad. Specialising in software development, from C++ and hardware through full-stack web to machine learning in Python.",
  },
  {
    label: "Coursework",
    title: "Machine vision, software architecture, penetration testing",
    text: "Project work in all three during autumn 2026.",
  },
  {
    label: "Languages",
    title: "Norwegian and English",
  },
];
