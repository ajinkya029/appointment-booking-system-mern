import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  CalendarDays,
  Clock3,
  IndianRupee,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";
import api from "../services/api";
export default function Book() {
  const { id } = useParams(),
    nav = useNavigate();
  const [doctor, setDoctor] = useState(null),
    [date, setDate] = useState(""),
    [slots, setSlots] = useState([]),
    [time, setTime] = useState(""),
    [reason, setReason] = useState(""),
    [loading, setLoading] = useState(true),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [success, setSuccess] = useState(false);
  const today = new Date(),
    minDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 10);
  useEffect(() => {
    api
      .get(`/doctors/${id}`)
      .then((r) => setDoctor(r.data.doctor))
      .catch(() => setError("Doctor not found."))
      .finally(() => setLoading(false));
  }, [id]);
  useEffect(() => {
    if (!date) return;
    setTime("");
    api
      .get("/appointments/slots", { params: { doctorId: id, date } })
      .then((r) => setSlots(r.data.slots))
      .catch(() => setSlots([]));
  }, [date, id]);
  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await api.post("/appointments", { doctorId: id, date, time, reason });
      setSuccess(true);
      setTimeout(() => nav("/dashboard"), 1400);
    } catch (err) {
      setError(
        err.response?.data?.message || "Booking failed. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  };
  if (loading) return <div className="center-state">Loading doctor…</div>;
  if (!doctor)
    return <div className="center-state">{error || "Doctor not found."}</div>;
  return (
    <div className="page-container booking-page">
      <button className="back-link" onClick={() => nav("/doctors")}>
        <ArrowLeft size={16} /> Back to doctors
      </button>
      <div className="booking-layout">
        <section className="booking-doctor">
          <div className="section-kicker">YOUR APPOINTMENT</div>
          <h1>Let's find a time for you.</h1>
          <div className="booking-doctor-card">
            <div className="doctor-avatar avatar-1">
              {String(doctor.name || "")
                .trim()
                .split(/\s+/)
                .filter((x) => /^[A-Z]/i.test(x))
                .slice(0, 2)
                .map((x) => x[0].toUpperCase())
                .join("") || "DR"}
            </div>
            <div>
              <span className="specialty-tag">{doctor.specialty}</span>
              <h3>{doctor.name}</h3>
              <p>{doctor.bio}</p>
              <span className="fee">
                <IndianRupee size={15} />
                {doctor.consultationFee || 0}
                <small> / consultation</small>
              </span>
            </div>
          </div>
          <div className="booking-note">
            <CheckCircle2 size={19} />
            <span>
              Appointments are available Monday to Friday, 9:00 AM – 5:00 PM, in
              30-minute slots.
            </span>
          </div>
        </section>
        <section className="booking-form-card">
          {success ? (
            <div className="success-state">
              <CheckCircle2 size={48} />
              <h2>You're booked!</h2>
              <p>
                Your appointment has been created. Taking you to your dashboard…
              </p>
            </div>
          ) : (
            <form onSubmit={submit} className="form-stack">
              <h2>Choose your visit</h2>
              <label className="field">
                <span>
                  <CalendarDays size={16} /> Select a date
                </span>
                <input
                  type="date"
                  min={minDate}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </label>
              {date && (
                <div className="field">
                  <span>
                    <Clock3 size={16} /> Available time slots
                  </span>
                  {slots.length ? (
                    <div className="slot-grid">
                      {slots.map((s) => (
                        <button
                          type="button"
                          key={s}
                          className={`slot ${time === s ? "selected" : ""}`}
                          onClick={() => setTime(s)}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className="muted-text">
                      No times available for this date. Please select another
                      day.
                    </p>
                  )}
                </div>
              )}
              <label className="field">
                <span>
                  Reason for visit <small>(optional)</small>
                </span>
                <textarea
                  rows="3"
                  maxLength="500"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Briefly describe what you'd like help with…"
                />
              </label>
              {error && <p className="error-text">{error}</p>}
              <button
                className="button button-full"
                disabled={!date || !time || busy}
              >
                {busy ? "Booking…" : "Confirm appointment"}
              </button>
              <p className="fine-print">
                You can review or cancel your appointment from your dashboard.
              </p>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
