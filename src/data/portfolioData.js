export const portfolioData = {
  personalInfo: {
    name: "Gaurav",
    title: "MERN Stack Developer",
    email: "gauravkhatri281@gmail.com",
    location: "Sonipat, Haryana, India",
    bio: "MERN Stack Developer skilled in building dynamic and scalable web applications using React, Node.js, Express, and MongoDB. Strong in Data Structures & Algorithms, REST APIs, authentication, and performance optimization with a focus on user-centric solutions.",
    avatar: "/avatar.png", // add your photo in public folder
  },

  socialLinks: [
    {
      name: "GitHub",
      url: "https://github.com/Gaurav281",
      icon: "FaGithub",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/gaurav-khatri-v8",
      icon: "FaLinkedin",
    },
    {
      name: "LeetCode",
      url: "https://leetcode.com/u/9rAy3ImtDx/",
      icon: "FaCode",
    },
  ],

  education: [
    {
      degree: "Bachelor of Technology (B.Tech) – Computer Science & Engineering",
      institution: "Gateway Institute of Engineering & Technology",
      year: "2022 – 2026",
      grade: "CGPA: 7.5",
      location: "Sonipat, Haryana",
    },
  ],

  experience: [
    {
      role: "Frontend Engineer Intern",
      company: "Zigguratss Artwork LLP",
      period: "Feb 2026 – Apr 2026",
      description: [
        "Developed responsive UI using React.js and TailwindCSS, improving user experience and consistency.",
        "Integrated REST APIs with frontend components for seamless data handling.",
        "Improved performance through reusable components and optimized rendering.",
      ],
    },
    {
      role: "Full Stack Web Developer Intern",
      company: "Null Classes",
      period: "July 2024 – August 2024",
      description: [
        "Worked on MERN stack projects with a strong focus on clean coding practices.",
        "Implemented Data Structures and Algorithms in real-world applications.",
        "Developed a user-friendly Question & Answer platform similar to Stack Overflow.",
        "Built secure authentication, search functionality, and voting system.",
        "Handled MongoDB database design and created responsive UI using React, CSS, and JavaScript.",
      ],
    },
  ],

  services: [
    {
      title: "MERN Stack Development",
      description:
        "Building full-stack web applications using React, Node.js, Express, and MongoDB.",
      icon: "FaCode",
    },
    {
      title: "Frontend Development",
      description:
        "Creating responsive, modern, and user-friendly interfaces with React and Tailwind CSS.",
      icon: "FaReact",
    },
    {
      title: "Backend & APIs",
      description:
        "Developing secure REST APIs with authentication using JWT and OTP-based verification.",
      icon: "FaServer",
    },
    {
      title: "Database Design",
      description:
        "Designing and managing scalable MongoDB databases for real-world applications.",
      icon: "FaDatabase",
    },
  ],

  projects: [
    {
      id: "betzone-flutter",
      title: "BetZone – Gaming & Betting Android App",
      description:
        "Built a cross-platform Android & web gaming application using Flutter and a Node.js/MongoDB backend. Implemented real-time WebSocket mini-games (Crash, Dice, Mines, Flip, HiLo, Wheel), wallet deposits and withdrawals, Telegram authentication, live bet feeds, leaderboards, and an admin panel.",
      category: "mobile",
      tech: [
        "Flutter",
        "Dart",
        "Provider",
        "Node.js",
        "Express.js",
        "MongoDB",
        "WebSockets",
        "JWT",
      ],
      github: "",
      live: "https://betzone45.vercel.app/",
      image: "/projects/betzone.png",
    },
    {
      id: "tournament-mern",
      title: "ArenaX – Gaming Tournament Platform",
      description:
        "Built a full-stack Free Fire & eSports tournament platform using the MERN stack with Google OAuth and JWT authentication. Implemented tournament registration, room management, Razorpay-integrated wallet and withdrawal workflows, leaderboards, spin & mini-game rewards, and an admin dashboard.",
      category: "fullstack",
      tech: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Redux Toolkit",
        "Tailwind CSS",
        "Razorpay",
        "Google OAuth",
      ],
      github: "",
      live: "https://ffplay.vercel.app/",
      image: "/projects/tournament.png",
    },
    {
      id: "movies-react",
      title: "StreamHub – Movie Discovery Website",
      description:
        "Developed a responsive movie and TV show discovery platform using React. Implemented real-time search, genre filtering, trending carousels, and detailed title views powered by third-party movie APIs with optimized rendering.",
      category: "frontend",
      tech: [
        "React.js",
        "JavaScript",
        "Tailwind CSS",
        "REST APIs",
        "Swiper",
      ],
      github: "",
      live: "https://gmovie.netlify.app/",
      image: "/projects/movies.png",
    },
    {
      id: "ecommerce-mern",
      title: "E-commerce Platform – Online Shopping System",
      description:
        "Built a full-stack e-commerce web application using the MERN stack with product browsing, category filtering, shopping cart, and order management. Implemented authentication, role-based access control, payment integration, and an admin dashboard for managing products, users, and orders.",
      category: "fullstack",
      tech: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "JWT",
        "Tailwind CSS",
        "REST APIs",
      ],
      github: "",
      live: "",
      image: "/projects/ecommerce.jpg",
    },
  ],

  skills: [
    { name: "React.js", level: 85 },
    { name: "JavaScript", level: 85 },
    { name: "Node.js", level: 80 },
    { name: "MongoDB", level: 75 },
    { name: "Express.js", level: 75 },
    { name: "Data Structures & Algorithms", level: 80 },
    { name: "Python", level: 70 },
    { name: "C / C++", level: 70 },
    { name: "SQL", level: 65 },
    { name: "Tailwind CSS", level: 80 },
    { name: "Git & GitHub", level: 75 },
  ],

  certifications: [
    "Mastering Data Structures & Algorithms – LinkedIn Learning",
    "React & CSS3 – LinkedIn Learning",
    "Computer Networks, OS, DBMS, OOPs – LinkedIn Learning",
    "JavaScript & Node-RED – IBM",
    "Clean Coding – IBM",
    "C Programming & Data Structures – Great Learning",
  ],

  achievements: [
    "President of Web Minds Club",
    "1st Rank in Web Wizard Competition",
    "Solved multiple problems on LeetCode",
    "Built 3+ Full Stack Projects",
  ],

  resumeUrl: "resume.pdf", // place your resume in public folder
};

export default portfolioData;
