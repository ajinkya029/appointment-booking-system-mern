import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  ArrowUpRight,
  Stethoscope,
  IndianRupee,
  CalendarDays,
} from "lucide-react";
import api from "../services/api";
export default function Doctors() {
  const [doctors, setDoctors] = useState([]),
    [search, setSearch] = useState(""),
    [loading, setLoading] = useState(true),
    [error, setError] = useState("");
  useEffect(() => {
    setLoading(true);
    api
      .get("/doctors", { params: { search } })
      .then((r) => setDoctors(r.data.doctors))
      .catch(() => setError("Could not load doctors. Please try again."))
      .finally(() => setLoading(false));
  }, [search]);
  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <div className="section-kicker">OUR MEDICAL NETWORK</div>
          <h1>Find your doctor.</h1>
          <p>
            Explore healthcare professionals and book a time that works for you.
          </p>
        </div>
        <div className="doctor-count">
          <strong>{doctors.length}</strong>
          <span>listed doctors</span>
        </div>
      </div>
      <div className="search-bar">
        <Search size={19} />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by doctor name or specialty…"
        />
      </div>
      {error && <p className="error-text">{error}</p>}
      {loading ? (
        <div className="center-state">Finding doctors…</div>
      ) : doctors.length === 0 ? (
        <div className="empty-state">
          <Stethoscope size={32} />
          <h3>No doctors found</h3>
          <p>Try another name or specialty.</p>
        </div>
      ) : (
        <div className="doctor-grid">
          {doctors.map((d, i) => (
            <article className="doctor-card" key={d._id}>
              <div className={`doctor-avatar avatar-${i % 4}`}>
                {String(d.name || "")
                  .trim()
                  .split(/\s+/)
                  .filter((x) => /^[A-Z]/i.test(x))
                  .slice(0, 2)
                  .map((x) => x[0].toUpperCase())
                  .join("") || "DR"}
              </div>
              <div className="doctor-info">
                <span className="specialty-tag">
                  {d.specialty || "Healthcare professional"}
                </span>
                <h3>{d.name}</h3>
                <p>
                  {d.bio ||
                    "Committed to providing thoughtful, patient-focused care."}
                </p>
              </div>
              <div className="doctor-card-bottom">
                <span className="fee">
                  <IndianRupee size={15} />
                  {d.consultationFee || 0}
                  <small> / visit</small>
                </span>
                <Link to={`/book/${d._id}`} className="book-link">
                  Book visit <ArrowUpRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
