import { useState } from "react";
import { INITIAL_APPLICATIONS, JOBS, STAGES } from "../data/jobs.js";

export default function Dashboard() {
  const [apps, setApps] = useState(INITIAL_APPLICATIONS);

  const updateStatus = (id, status) =>
    setApps(apps.map((a) => (a.id === id ? { ...a, status } : a)));

  const jobTitle = (jobId) => JOBS.find((j) => j.id === jobId)?.title;

  return (
    <>
      <h2>Recruiter dashboard</h2>
      <div className="stats">
        <div className="card stat"><strong>{JOBS.length}</strong><span>Open jobs</span></div>
        <div className="card stat"><strong>{apps.length}</strong><span>Applications</span></div>
        <div className="card stat">
          <strong>{apps.filter((a) => a.status === "Selected").length}</strong><span>Selected</span>
        </div>
      </div>

      <div className="board">
        {STAGES.map((stage) => (
          <div className="column" key={stage}>
            <h4>{stage} ({apps.filter((a) => a.status === stage).length})</h4>
            {apps.filter((a) => a.status === stage).map((a) => (
              <div className="candidate" key={a.id}>
                <strong>{a.name}</strong>
                <span className="muted">{jobTitle(a.jobId)}</span>
                <select value={a.status} onChange={(e) => updateStatus(a.id, e.target.value)}>
                  {STAGES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}
