export const STAGES = ["Applied", "Screening", "Interview", "Selected", "Rejected"];

export const JOBS = [
  { id: 1, title: "Frontend Developer", company: "TechNova", location: "Lucknow", type: "Full-time",
    skills: ["HTML", "CSS", "JavaScript", "React"],
    description: "Build responsive user interfaces using React.js and work closely with the design and backend teams." },
  { id: 2, title: "Backend Developer", company: "CodeCraft", location: "Noida", type: "Full-time",
    skills: ["Node.js", "Express", "MongoDB"],
    description: "Design REST APIs and manage databases for our hiring platform." },
  { id: 3, title: "Data Analyst Intern", company: "InsightLabs", location: "Remote", type: "Internship",
    skills: ["Python", "SQL", "Excel"],
    description: "Clean, analyse and visualise data to support business decisions." },
  { id: 4, title: "UI/UX Designer", company: "PixelWorks", location: "Delhi", type: "Part-time",
    skills: ["Figma", "Prototyping", "CSS"],
    description: "Create wireframes and prototypes for web applications." },
];

export const INITIAL_APPLICATIONS = [
  { id: 1, name: "Aman Verma", jobId: 1, status: "Applied" },
  { id: 2, name: "Riya Sharma", jobId: 1, status: "Screening" },
  { id: 3, name: "Karan Singh", jobId: 2, status: "Interview" },
  { id: 4, name: "Neha Gupta", jobId: 3, status: "Applied" },
  { id: 5, name: "Rohit Yadav", jobId: 2, status: "Selected" },
  { id: 6, name: "Sneha Patel", jobId: 4, status: "Rejected" },
];
