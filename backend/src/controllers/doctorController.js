import User from "../models/User.js";
export async function listDoctors(req, res) {
  const filter = { role: "doctor" };
  if (req.query.search)
    filter.$or = [
      { name: { $regex: req.query.search, $options: "i" } },
      { specialty: { $regex: req.query.search, $options: "i" } },
    ];
  const doctors = await User.find(filter)
    .select("name specialty bio consultationFee")
    .sort({ name: 1 });
  res.json({ doctors });
}
export async function getDoctor(req, res) {
  const doctor = await User.findOne({
    _id: req.params.id,
    role: "doctor",
  }).select("name specialty bio consultationFee");
  if (!doctor) return res.status(404).json({ message: "Doctor not found." });
  res.json({ doctor });
}
