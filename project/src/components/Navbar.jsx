import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="navbar">
      <span className="brand">ATS</span>
      <nav>
        <NavLink to="/jobs">Jobs</NavLink>
        {user?.role === "recruiter" && <NavLink to="/dashboard">Dashboard</NavLink>}
        {!user && <NavLink to="/login">Login</NavLink>}
        {!user && <NavLink to="/register">Register</NavLink>}
        {user && (
          <>
            <span className="muted">Hi, {user.name}</span>
            <button className="btn small" onClick={handleLogout}>Logout</button>
          </>
        )}
      </nav>
    </header>
  );
}
