import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "./models/User.js";
import Appointment from "./models/Appointment.js";

await mongoose.connect(process.env.MONGO_URI);

const doctors = [
  {
    name: "Dr. Aditi Sharma",
    email: "aditi@example.com",
    specialty: "General Physician",
    bio: "Primary care, preventive health and everyday medical concerns.",
    consultationFee: 500,
  },
  {
    name: "Dr. Rohan Mehta",
    email: "rohan@example.com",
    specialty: "Dermatologist",
    bio: "Skin, hair and nail health with evidence-based treatment.",
    consultationFee: 800,
  },
  {
    name: "Dr. Neha Kulkarni",
    email: "neha@example.com",
    specialty: "Cardiologist",
    bio: "Heart health, risk assessment and ongoing cardiac care.",
    consultationFee: 1000,
  },
];
const patients = [
  { name: "Priya Patil", email: "priya@example.com" },
  { name: "Rahul Deshmukh", email: "rahul@example.com" },
  { name: "Sneha Joshi", email: "sneha@example.com" },
  { name: "Arjun Shah", email: "arjun@example.com" },
];

const doctorPassword = await bcrypt.hash("Doctor123!", 12);
for (const doctor of doctors) {
  await User.updateOne(
    { email: doctor.email },
    { $set: { ...doctor, role: "doctor", password: doctorPassword } },
    { upsert: true },
  );
}
const patientPassword = await bcrypt.hash("Patient123!", 12);
for (const patient of patients) {
  await User.updateOne(
    { email: patient.email },
    { $set: { ...patient, role: "patient", password: patientPassword } },
    { upsert: true },
  );
}

const doctorDocs = await User.find({
  email: { $in: doctors.map((d) => d.email) },
});
const patientDocs = await User.find({
  email: { $in: patients.map((p) => p.email) },
});
const doctorByEmail = new Map(doctorDocs.map((d) => [d.email, d]));
const patientByEmail = new Map(patientDocs.map((p) => [p.email, p]));
const day = (offset) => {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + offset);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};
const demoAppointments = [
  {
    patient: "priya@example.com",
    doctor: "aditi@example.com",
    offset: -1,
    time: "10:00",
    reason: "Routine health check-up",
    status: "completed",
  },
  {
    patient: "rahul@example.com",
    doctor: "rohan@example.com",
    offset: 1,
    time: "09:30",
    reason: "Skin irritation and allergy consultation",
    status: "pending",
  },
  {
    patient: "sneha@example.com",
    doctor: "neha@example.com",
    offset: 1,
    time: "11:00",
    reason: "Follow-up for blood pressure",
    status: "confirmed",
  },
  {
    patient: "arjun@example.com",
    doctor: "aditi@example.com",
    offset: 2,
    time: "14:30",
    reason: "Fever and seasonal flu symptoms",
    status: "pending",
  },
  {
    patient: "priya@example.com",
    doctor: "rohan@example.com",
    offset: 3,
    time: "10:30",
    reason: "Acne treatment follow-up",
    status: "confirmed",
  },
  {
    patient: "rahul@example.com",
    doctor: "neha@example.com",
    offset: 4,
    time: "15:00",
    reason: "General cardiac consultation",
    status: "pending",
  },
];
let created = 0;
for (const item of demoAppointments) {
  const patient = patientByEmail.get(item.patient);
  const doctor = doctorByEmail.get(item.doctor);
  const date = day(item.offset);
  const exists = await Appointment.findOne({
    patient: patient._id,
    doctor: doctor._id,
    date,
    time: item.time,
  });
  if (!exists) {
    await Appointment.create({
      patient: patient._id,
      doctor: doctor._id,
      date,
      time: item.time,
      reason: item.reason,
      status: item.status,
    });
    created++;
  }
}
console.log(
  `Seeded ${doctors.length} demo doctors, ${patients.length} demo patients, and ${created} new demo appointments.`,
);
console.log("Doctor password: Doctor123!");
console.log("Patient password: Patient123!");
await mongoose.disconnect();
