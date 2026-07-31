import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>JobPortal</h2>

      <div style={styles.links}>
        <Link style={styles.link} to="/">
          Home
        </Link>

        <Link style={styles.link} to="/jobs">
          Jobs
        </Link>

        {!user && (
          <>
            <Link style={styles.link} to="/login">
              Login
            </Link>

            <Link style={styles.link} to="/register">
              Register
            </Link>
          </>
        )}

        {user && user.role === "student" && (
          <>
            <Link style={styles.link} to="/my-applications">
              My Applications
            </Link>

            <Link style={styles.link} to="/profile">
              Profile
            </Link>
          </>
        )}

        {user && user.role === "recruiter" && (
          <>
            <Link style={styles.link} to="/create-company">
              Create Company
            </Link>

            <Link style={styles.link} to="/create-job">
              Create Job
            </Link>

            <Link style={styles.link} to="/my-jobs">
              My Jobs
            </Link>

            <Link style={styles.link} to="/recruiter-dashboard">
              Dashboard
            </Link>

            <Link style={styles.link} to="/profile">
              Profile
            </Link>
          </>
        )}

        {user && (
          <button
            onClick={handleLogout}
            style={styles.button}
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#2563eb",
    color: "#fff",
    padding: "15px 40px",
  },

  logo: {
    margin: 0,
  },

  links: {
    display: "flex",
    alignItems: "center",
    gap: "18px",
  },

  link: {
    color: "#fff",
    textDecoration: "none",
    fontWeight: "500",
  },

  button: {
    padding: "8px 15px",
    border: "none",
    borderRadius: "5px",
    background: "#ef4444",
    color: "#fff",
    cursor: "pointer",
  },
};

export default Navbar;