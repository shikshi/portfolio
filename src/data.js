export const profile = {
  name: "Shikshit Kumar",
  role: "Software developer working across games, the web and machine learning.",
  intro: "Computer Engineering graduate from Ahmedabad. I've built 2D games used by 1,000+ users, and I'm now deepening my skills in machine learning.",
  email: "shikshitkumar401@gmail.com",
  github: "https://github.com/shikshi",
};

export const experience = [
  {
    role: "Software Development Executive",
    company: "Upsquare Technologies",
    dates: "Jun 2024 – May 2025",
    points: [
      "Developed 2+ interactive 2D games used by 1,000+ users.",
      "Designed an OOP-based architecture for game mechanics, scoring and UI components.",
      "Worked with cross-functional teams to ship features and stable production builds.",
      "Optimized performance and fixed critical bugs for smoother gameplay.",
    ],
    tech: "Unity, Cocos2d-x",
  },
  {
    role: "Software Development Trainee",
    company: "QSpiders",
    dates: "Jan 2024 – Mar 2024",
    points: ["Built a responsive e-commerce website clone with React."],
    tech: "React",
  },
];

const ml = "Python, NumPy, Pandas, Matplotlib, Seaborn, Scikit-learn";

export const projects = [
  {
    name: "House Price Prediction",
    description: "Explored and cleaned housing data, built a linear regression model, and evaluated it with MAE, RMSE and R².",
    tech: ml,
  },
  {
    name: "Post Management Web App",
    description: "Server-rendered app to create, view and edit posts through RESTful routes, with UUID identifiers and method-override for PATCH.",
    tech: "Node.js, Express.js, EJS, JavaScript",
  },
  {
    name: "Linear Regression and EDA",
    description: "Studied distributions and correlations, handled missing values, then trained and evaluated a regression model.",
    tech: ml,
  },
];

export const skills = {
  Languages: ["Python", "JavaScript", "Java", "HTML", "CSS", "SQL"],
  Frameworks: ["React", "Node.js", "Express.js"],
  "Game development": ["Unity", "Cocos2d-x"],
  "Data and ML": ["NumPy", "Pandas", "Matplotlib", "Seaborn", "Scikit-learn"],
  Databases: ["MySQL"],
};

export const education = [
  { title: "B.E. Computer Engineering", place: "Gujarat Technological University, 2020–2024" },
  { title: "Data Science & Artificial Intelligence", place: "IIT Mandi, Masai School" },
];
