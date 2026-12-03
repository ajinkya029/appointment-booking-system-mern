import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Activity,
  CalendarDays,
  LogOut,
  UserRound,
  Stethoscope,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  return (
    <div className="app-shell">
      <header className="topbar">
        <Link to="/" className="brand">
          <span className="brand-icon">
            <Activity size={21} />
          </span>
          carepoint
        </Link>
        <nav>
          <NavLink to="/doctors">Find a doctor</NavLink>
          {user && (
            <NavLink to="/dashboard">
              {user.role === "doctor" ? "Appointments" : "My appointments"}
            </NavLink>
          )}
        </nav>
        <div className="nav-right">
          {user ? (
            <>
              <span className="welcome">Hi, {user.name.split(" ")[0]}</span>
              <button
                className="icon-button"
                title="Sign out"
                onClick={() => {
                  logout();
                  navigate("/");
                }}
              >
                <LogOut size={18} />
              </button>
            </>
          ) : (
            <>
              <Link className="login-link" to="/login">
                Log in
              </Link>
              <Link className="button button-small" to="/register">
                Create account
              </Link>
            </>
          )}
        </div>
      </header>
      <main>{children}</main>
      <footer>
        <div className="footer-brand">
          <span className="brand-icon">
            <Activity size={18} />
          </span>{" "}
          carepoint
        </div>
        <span>Healthcare, made easier.</span>
        <span>© {new Date().getFullYear()} CarePoint</span>
      </footer>
    </div>
  );
}
