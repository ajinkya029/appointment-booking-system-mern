import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarCheck,
  Clock3,
  ShieldCheck,
  Stethoscope,
  HeartPulse,
  Star,
} from "lucide-react";
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-dot" /> YOUR HEALTH, OUR PRIORITY
          </div>
          <h1>
            Good health starts with <em>the right care.</em>
          </h1>
          <p className="hero-sub">
            Find trusted doctors, choose a time that works for you, and book
            your next appointment in just a few clicks.
          </p>
          <div className="hero-actions">
            <Link to="/doctors" className="button">
              Book an appointment <ArrowRight size={18} />
            </Link>
            <Link to="/register" className="text-link">
              Create a free account
            </Link>
          </div>
          <div className="trust-row">
            <div className="avatar-stack">
              <span>AS</span>
              <span>RM</span>
              <span>NK</span>
            </div>
            <div>
              <strong>Care that fits your life</strong>
              <small>Simple · Secure · Convenient</small>
            </div>
          </div>
        </div>
        <div className="hero-art">
          <div className="art-glow" />
          <div className="doctor-illustration">
            <div className="doctor-circle">
              <Stethoscope size={76} />
            </div>
            <div className="doctor-caption">
              <span className="online-dot" /> Doctors you can trust
            </div>
          </div>
          <div className="floating-card card-appointment">
            <span className="float-icon">
              <CalendarCheck size={19} />
            </span>
            <div>
              <strong>Easy booking</strong>
              <small>Your time, your choice</small>
            </div>
            <span className="check-mark">✓</span>
          </div>
          <div className="floating-card card-rating">
            <span className="rating-star">
              <Star size={17} fill="currentColor" />
            </span>
            <div>
              <strong>Care comes first</strong>
              <small>Patient-focused service</small>
            </div>
          </div>
        </div>
      </section>
      <section className="benefits">
        <div className="section-kicker">WHY CAREPOINT</div>
        <h2>Care made simple, from start to finish.</h2>
        <div className="benefit-grid">
          <article>
            <span className="benefit-icon">
              <Stethoscope />
            </span>
            <h3>Trusted specialists</h3>
            <p>
              Explore doctor profiles and find the right expertise for your
              needs.
            </p>
          </article>
          <article>
            <span className="benefit-icon">
              <Clock3 />
            </span>
            <h3>Convenient time slots</h3>
            <p>Choose from available appointments that fit your schedule.</p>
          </article>
          <article>
            <span className="benefit-icon">
              <ShieldCheck />
            </span>
            <h3>Your care, organized</h3>
            <p>
              Keep track of upcoming visits and appointment updates in one
              place.
            </p>
          </article>
        </div>
      </section>
      <section className="cta-band">
        <div>
          <div className="section-kicker">TAKE THE NEXT STEP</div>
          <h2>Make time for your health.</h2>
          <p>Find a doctor and book your appointment today.</p>
        </div>
        <Link to="/doctors" className="button button-light">
          Explore doctors <ArrowRight size={18} />
        </Link>
      </section>
    </>
  );
}
