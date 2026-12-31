import { useState } from "react";
import { JOBS } from "../data/jobs.js";
import JobCard from "../components/JobCard.jsx";

export default function Jobs() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All");

  const filtered = JOBS.filter((j) => {
    const text = `${j.title} ${j.company} ${j.skills.join(" ")}`.toLowerCase();
    return text.includes(query.toLowerCase()) && (type === "All" || j.type === type);
  });

  return (
    <>
      <h2>Open positions</h2>
      <div className="filters">
        <input placeholder="Search by title, company or skill" value={query} onChange={(e) => setQuery(e.target.value)} />
        <select value={type} onChange={(e) => setType(e.target.value)}>
          {["All", "Full-time", "Part-time", "Internship"].map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>
      <div className="grid">
        {filtered.map((job) => <JobCard key={job.id} job={job} />)}
      </div>
      {filtered.length === 0 && <p className="muted">No jobs match your search.</p>}
    </>
  );
}
