import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
const tokenFor = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
const publicUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  specialty: user.specialty,
  bio: user.bio,
  consultationFee: user.consultationFee,
});
export async function register(req, res) {
  try {
    const { name, email, password, role, specialty, bio, consultationFee } =
      req.body;
    if (!name || !email || !password)
      return res
        .status(400)
        .json({ message: "Name, email and password are required." });
    if (password.length < 8)
      return res
        .status(400)
        .json({ message: "Password must contain at least 8 characters." });
    if (role === "doctor" && !specialty?.trim())
      return res
        .status(400)
        .json({ message: "Please provide your medical specialty." });
    if (await User.findOne({ email }))
      return res
        .status(409)
        .json({ message: "An account with this email already exists." });
    const hashed = await bcrypt.hash(password, 12);
    const user = await User.create({
      name,
      email,
      password: hashed,
      role: role === "doctor" ? "doctor" : "patient",
      specialty: role === "doctor" ? specialty : "",
      bio,
      consultationFee: role === "doctor" ? Number(consultationFee || 0) : 0,
    });
    res.status(201).json({ token: tokenFor(user._id), user: publicUser(user) });
  } catch (error) {
    res.status(500).json({ message: "Unable to create account." });
  }
}
export async function login(req, res) {
  const user = await User.findOne({
    email: req.body.email?.toLowerCase(),
  }).select("+password");
  if (!user || !(await bcrypt.compare(req.body.password || "", user.password)))
    return res.status(401).json({ message: "Email or password is incorrect." });
  res.json({ token: tokenFor(user._id), user: publicUser(user) });
}
export const me = (req, res) => res.json({ user: publicUser(req.user) });
