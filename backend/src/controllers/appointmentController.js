import Appointment from "../models/Appointment.js";
import User from "../models/User.js";
const populate = [
  { path: "doctor", select: "name specialty consultationFee" },
  { path: "patient", select: "name email" },
];
const validDateTime = (date, time) =>
  /^\d{4}-\d{2}-\d{2}$/.test(date || "") &&
  /^(?:[01]\d|2[0-3]):(?:00|30)$/.test(time || "") &&
  new Date(`${date}T${time}:00`) > new Date();
export async function createAppointment(req, res) {
  try {
    const { doctorId, date, time, reason } = req.body;
    const doctor = await User.findOne({ _id: doctorId, role: "doctor" });
    if (!doctor) return res.status(404).json({ message: "Doctor not found." });
    if (!validDateTime(date, time))
      return res
        .status(400)
        .json({
          message: "Choose a future date and a time on the hour or half-hour.",
        });
    const appointment = await Appointment.create({
      patient: req.user._id,
      doctor: doctorId,
      date,
      time,
      reason,
    });
    await appointment.populate(populate);
    res.status(201).json({ appointment });
  } catch (error) {
    if (error.code === 11000)
      return res
        .status(409)
        .json({
          message:
            "That time slot has just been booked. Please choose another.",
        });
    res.status(500).json({ message: "Unable to book appointment." });
  }
}
export async function listAppointments(req, res) {
  const filter =
    req.user.role === "doctor"
      ? { doctor: req.user._id }
      : { patient: req.user._id };
  if (
    req.query.status &&
    ["pending", "confirmed", "completed", "cancelled"].includes(
      req.query.status,
    )
  )
    filter.status = req.query.status;
  const appointments = await Appointment.find(filter)
    .populate(populate)
    .sort({ date: 1, time: 1 });
  res.json({ appointments });
}
export async function updateAppointment(req, res) {
  const appointment = await Appointment.findById(req.params.id);
  if (!appointment)
    return res.status(404).json({ message: "Appointment not found." });
  const isDoctor =
    req.user.role === "doctor" && appointment.doctor.equals(req.user._id);
  const isPatient =
    req.user.role === "patient" && appointment.patient.equals(req.user._id);
  if (!isDoctor && !isPatient)
    return res
      .status(403)
      .json({ message: "You cannot update this appointment." });
  const { status } = req.body;
  const allowed = isDoctor
    ? ["confirmed", "completed", "cancelled"]
    : ["cancelled"];
  if (!allowed.includes(status))
    return res
      .status(400)
      .json({ message: "That status change is not allowed." });
  if (appointment.status === "completed" || appointment.status === "cancelled")
    return res
      .status(400)
      .json({ message: "This appointment is already closed." });
  appointment.status = status;
  await appointment.save();
  await appointment.populate(populate);
  res.json({ appointment });
}
export async function availableSlots(req, res) {
  const { doctorId, date } = req.query;
  if (!doctorId || !/^\d{4}-\d{2}-\d{2}$/.test(date || ""))
    return res.status(400).json({ message: "Doctor and date are required." });
  const booked = await Appointment.find({
    doctor: doctorId,
    date,
    status: { $in: ["pending", "confirmed"] },
  }).select("time");
  const slots = [];
  for (let hour = 9; hour < 17; hour++)
    for (const minute of ["00", "30"]) {
      const time = `${String(hour).padStart(2, "0")}:${minute}`;
      if (
        !booked.some((a) => a.time === time) &&
        new Date(`${date}T${time}:00`) > new Date()
      )
        slots.push(time);
    }
  res.json({ slots });
}
