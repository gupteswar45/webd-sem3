import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { JOBS } from "../data/jobs.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function JobDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const job = JOBS.find((j) => j.id === Number(id));
  const [applied, setApplied] = useState(false);

  if (!job) return <p>Job not found. <Link to="/jobs">Back to jobs</Link></p>;

  return (
    <section className="card">
      <Link to="/jobs" className="muted">← Back to jobs</Link>
      <h2>{job.title}</h2>
      <p className="muted">{job.company} · {job.location} · {job.type}</p>
      <p>{job.description}</p>
      <div className="tags">
        {job.skills.map((s) => <span className="tag" key={s}>{s}</span>)}
      </div>
      {!user && <p>Please <Link to="/login">login</Link> to apply.</p>}
      {user?.role === "candidate" && (
        <button className="btn" disabled={applied} onClick={() => setApplied(true)}>
          {applied ? "Applied ✓" : "Apply now"}
        </button>
      )}
      {user?.role === "recruiter" && <p className="muted">Recruiters cannot apply to jobs.</p>}
    </section>
  );
}
