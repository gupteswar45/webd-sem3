import { Link } from "react-router-dom";

export default function JobCard({ job }) {
  return (
    <article className="card">
      <h3>{job.title}</h3>
      <p className="muted">{job.company} · {job.location} · {job.type}</p>
      <div className="tags">
        {job.skills.map((s) => <span className="tag" key={s}>{s}</span>)}
      </div>
      <Link className="btn" to={`/jobs/${job.id}`}>View details</Link>
    </article>
  );
}
