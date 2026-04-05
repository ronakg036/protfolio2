export const portfolioData = {
  personalInfo: {
    name: "Ronak Gondaliya",
    role: "BTech IT Student | Competitive Programmer | Full-Stack Developer",
    intro:
      "I am a BTech IT student focused on Data Structures & Algorithms and scalable full-stack development. I actively solve problems across multiple coding platforms and build real-world systems like Campus Connect.",
    location: "India",
    promptUser: "ronak",
    promptHost: "portfolio",
    details: [
      { label: "Name", value: "Ronak Gondaliya" },
      {
        label: "Role",
        value: "BTech IT Student | Competitive Programmer",
      },
      { label: "Focus", value: "DSA + Full-Stack Development" },
      { label: "Location", value: "India" },
    ],
  },

  ui: {
    welcomeBanner: [
      "Welcome to Ronak's CLI Portfolio v1.0.0",
      "Type 'help' to list available commands.",
      "Try: about ; skills ; projects ; profiles",
      "Pro tip: project campus-connect",
    ],
    placeholders: {
      input: "Type a command...",
    },
    labels: {
      themeToggle: "Switch Theme",
      terminalTitle: "ronak@portfolio",
      terminalSubtitle: "interactive-session",
      loading: "Processing command...",
      unknownCommand: "Command not found. Type 'help'.",
      noProjectFound: "Project not found. Use 'projects'.",
      skillsHeader: "Skill Stack",
      projectsHeader: "Projects",
      projectHeader: "Project",
      contactHeader: "Contact Links",
      achievementsHeader: "Achievements",
      profilesHeader: "Coding Profiles",
      leadershipHeader: "Leadership",
      eventsHeader: "Events",
      helpHeader: "Commands",
      aboutHeader: "About",
      projectTechLabel: "Tech",
      linkLabel: "Link",
      profileStatsLabel: "Stats",
      currentDateLabel: "Current Date",
    },
    themes: {
      retro: { name: "retro", displayName: "Retro Green" },
      modern: { name: "modern", displayName: "Modern White" },
    },
  },

  commands: {
    help: "Show all commands",
    about: "Show profile summary",
    skills: "Show skills",
    projects: "List projects",
    project: "Show project details: project [name]",
    profiles: "Show coding profiles",
    achievements: "Show achievements",
    leadership: "Show roles",
    events: "Show hosted events",
    contact: "Show links",
    clear: "Clear terminal",
    whoami: "Show name",
    date: "Show date",
  },

  skills: [
    {
      category: "Languages",
      items: ["Java (Primary)", "C", "C++", "SQL", "JavaScript"],
    },
    {
      category: "Backend & Web",
      items: [
        "Spring Boot",
        "Spring Security",
        "JWT",
        "React",
        "JSP",
        "Servlet",
      ],
    },
    {
      category: "Android",
      items: ["Java", "Firebase"],
    },
    {
      category: "Core",
      items: [
        "Data Structures & Algorithms",
        "Object-Oriented Programming",
        "Competitive Programming",
      ],
    },
    {
      category: "Tools",
      items: ["Git", "GitHub", "Postman", "IntelliJ", "VS Code"],
    },
  ],

  projects: [
    {
      name: "campus-connect",
      title: "Campus Connect",
      description:
        "A scalable full-stack platform for college communication, announcements, research sharing, and club management with role-based access.",
      tech: ["React", "Spring Boot", "SQL", "JWT", "Redis"],
      links: {
        github: "https://github.com/vasuchandrani/Campus-Connect",
        demo: "https://campus-conect.xyz",
      },
    },
    {
      name: "expense-tracker",
      title: "Expense Tracker App",
      description:
        "Android app to track daily expenses with Firebase authentication and real-time data storage.",
      tech: ["Java", "Android", "Firebase"],
      links: {
        github: "https://github.com/ronak1743/Expense-Tracker",
      },
    },
    {
      name: "sudoku-ninja",
      title: "Sudoku Ninja",
      description:
        "Interactive Sudoku game with solver, generator, hints, timer, and scoring using backtracking.",
      tech: ["Java", "AWT", "Backtracking"],
      links: {
        github: "https://github.com/ronak1743/Sudoku-Ninja",
      },
    },
  ],

  codingProfiles: [
    {
      platform: "LeetCode",
      username: "gondaliyaronak78",
      stats: ["700+ problems solved", "Top 15%"],
      link: "https://leetcode.com/u/gondaliyaronak78/",
    },
    {
      platform: "Codeforces",
      username: "gondaliyaronak78",
      stats: ["Max Rating: 1249 (Pupil)", "400+ problems"],
      link: "https://codeforces.com/profile/gondaliyaronak78",
    },
    {
      platform: "CodeChef",
      username: "error_four_04",
      stats: ["3★ (1652 rating)", "Global Rank 267"],
      link: "https://www.codechef.com/users/error_four_04",
    },
    {
      platform: "GeeksforGeeks",
      username: "ronak1743",
      stats: ["400+ problems solved"],
      link: "https://www.geeksforgeeks.org/user/ronak1743/",
    },
    {
      platform: "Codolio",
      username: "Ronak78",
      stats: ["1600+ total problems"],
      link: "https://codolio.com/profile/Ronak78",
    },
  ],

  achievements: [
    {
      title: "CodeChef 3★",
      details: ["1652 rating", "Global Rank 267 in Starters"],
    },
    {
      title: "Codeforces Pupil",
      details: ["Max rating 1249", "400+ problems solved"],
    },
    {
      title: "LeetCode Performance",
      details: ["Top 15%", "700+ problems solved"],
    },
    {
      title: "Overall Problem Solving",
      details: ["1600+ problems across platforms"],
    },
  ],

  leadership: [
    {
      role: "Competitive Programming Team Member",
      organization: "GDG DDU",
      impact:
        "Contributed to CP community, peer learning, and contest preparation.",
    },
  ],

  eventsHosted: [
    {
      title: "DU Hacks 4.0",
      description: "Organizer for national-level hackathon.",
    },
    {
      title: "DU Hacks 5.0",
      description: "Organizer managing large-scale hackathon execution.",
    },
    {
      title: "CodeQuest 1.0",
      description: "Organized competitive programming contest.",
    },
    {
      title: "CodeQuest 2.0",
      description: "Improved contest experience and participation.",
    },
  ],

  contact: [
    {
      label: "Email",
      value: "gondaliyaronak78@gmail.com",
      href: "mailto:gondaliyaronak78@gmail.com",
    },
    {
      label: "GitHub",
      value: "github.com/ronak1743",
      href: "https://github.com/ronak1743",
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/ronak-gondaliya",
      href: "https://www.linkedin.com/in/ronak-gondaliya",
    },
  ],
}