import dbConnect from "../../lib/mongoose";

export default async function handler(req, res) {
  try {
    await dbConnect();
  } catch (error) {
    console.error("MongoDB connection error:", error);
    return res.status(500).json({ error: "Database connection error" });
  }

  res.status(200).json({ name: "John Doe" });
}
