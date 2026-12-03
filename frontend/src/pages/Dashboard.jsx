import { useEffect, useState } from "react";
import {
  CalendarDays,
  Clock3,
  UserRound,
  CheckCircle2,
  XCircle,
  ClipboardList,
} from "lucide-react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
const fmtDate = (s) =>
  new Date(`${s}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
export default function Dashboard() {
  const { user } = useAuth();
  const [items, setItems] = useState([]),
    [loading, setLoading] = useState(true),
    [error, setError] = useState(""),
    [filter, setFilter] = useState("all");
  const load = () =>
    api
      .get("/appointments")
      .then((r) => setItems(r.data.appointments))
      .catch(() => setError("Could not load appointments."))
      .finally(() => setLoading(false));
  useEffect(() => {
    load();
  }, []);
  const update = async (id, status) => {
    try {
      await api.patch(`/appointments/${id}`, { status });
      load();
    } catch (e) {
      setError(e.response?.data?.message || "Could not update appointment.");
    }
  };
  const visible = items.filter((a) => filter === "all" || a.status === filter);
  const upcoming = items.filter((a) =>
    ["pending", "confirmed"].includes(a.status),
  ).length;
  return (
    <div className="page-container">
      <div className="page-heading dashboard-heading">
        <div>
          <div className="section-kicker">YOUR CARE SPACE</div>
          <h1>
            {user.role === "doctor"
              ? "Appointment overview"
              : "Your appointments"}
            .
          </h1>
          <p>
            {user.role === "doctor"
              ? "Manage patient visits and keep your schedule up to date."
              : "All your visits, neatly organized in one place."}
          </p>
        </div>
        <div className="dashboard-stat">
          <span className="stat-icon">
            <CalendarDays />
          </span>
          <div>
            <strong>{upcoming}</strong>
            <small>Upcoming visits</small>
          </div>
        </div>
      </div>
      <div className="dashboard-toolbar">
        <div className="filter-tabs">
          {["all", "pending", "confirmed", "completed", "cancelled"].map(
            (f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={filter === f ? "active" : ""}
              >
                {f === "all" ? "All" : f[0].toUpperCase() + f.slice(1)}
              </button>
            ),
          )}
        </div>
        <button
          className="refresh-button"
          onClick={() => {
            setLoading(true);
            load();
          }}
        >
          Refresh
        </button>
      </div>
      {error && <p className="error-text">{error}</p>}
      {loading ? (
        <div className="center-state">Loading appointments…</div>
      ) : visible.length === 0 ? (
        <div className="empty-state">
          <ClipboardList size={34} />
          <h3>No appointments here</h3>
          <p>
            {user.role === "doctor"
              ? "Patient bookings will appear here."
              : "When you book a visit, it will show up here."}
          </p>
        </div>
      ) : (
        <div className="appointment-list">
          {visible.map((a) => (
            <article className="appointment-card" key={a._id}>
              <div className="appointment-date">
                <strong>{new Date(`${a.date}T00:00:00`).getDate()}</strong>
                <span>
                  {new Date(`${a.date}T00:00:00`).toLocaleDateString("en-IN", {
                    month: "short",
                  })}
                </span>
              </div>
              <div className="appointment-main">
                <div className="appointment-title">
                  <h3>
                    {user.role === "doctor"
                      ? a.patient?.name
                      : `${a.doctor?.name || "Doctor"}`}
                  </h3>
                  <span className={`status status-${a.status}`}>
                    {a.status}
                  </span>
                </div>
                <p>
                  {user.role === "doctor"
                    ? a.patient?.email
                    : a.doctor?.specialty}
                </p>
                <div className="appointment-meta">
                  <span>
                    <CalendarDays size={14} />
                    {fmtDate(a.date)}
                  </span>
                  <span>
                    <Clock3 size={14} />
                    {a.time}
                  </span>
                  {a.reason && (
                    <span>
                      <UserRound size={14} />
                      {a.reason}
                    </span>
                  )}
                </div>
              </div>
              <div className="appointment-actions">
                {user.role === "doctor" && a.status === "pending" && (
                  <button
                    className="action-confirm"
                    onClick={() => update(a._id, "confirmed")}
                  >
                    <CheckCircle2 size={15} /> Confirm
                  </button>
                )}
                {user.role === "doctor" && a.status === "confirmed" && (
                  <button
                    className="action-confirm"
                    onClick={() => update(a._id, "completed")}
                  >
                    Mark completed
                  </button>
                )}
                {["pending", "confirmed"].includes(a.status) && (
                  <button
                    className="action-cancel"
                    onClick={() => update(a._id, "cancelled")}
                  >
                    <XCircle size={15} /> Cancel
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
