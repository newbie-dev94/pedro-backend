import { prisma } from "../config/db.js";
import bcrypt from "bcryptjs";

const register = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    //check if user already exists
    console.log("Checking if user exists with email:", email);
    const userExists = await prisma.user.findUnique({
      where: { email },
    });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    //Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    //Create user
    const user = await prisma.user.create({
      data: { name, email, password: hashedPassword },
    });
    res.status(201).json({
      status: "success",
      data: { user: { id: user.id, name: user.name, email: user.email } },
    });
  } catch (error) {
    console.log("Error during registration:", error);
    res.status(500).json({ status: "error", message: error.message });
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;
  // check if user email exists
  const user = await prisma.user.findUnique({
    where: { email },
  });
  if (!user) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  // check if password is correct
  const isPasswordCorrect = await bcrypt.compare(password, user.password);
  if(!isPasswordCorrect) {
    return res.status(401).json({ message: "Invalid email or password" });
  }
  res.status(200).json({
    status: "success",
    data: {user: { id: user.id, email:user.email}},
  });
};

export { register, login };
