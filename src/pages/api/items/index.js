import dbConnect from "../../../lib/mongoose";
import Item from "../../../models/Item";

export default async function handler(req, res) {
    await dbConnect();

    if (req.method === "GET") {
        try {
            const items = await Item.find({}).sort({ createdAt: -1 }).lean();
            return res.status(200).json({ success: true, data: items });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ success: false, error: "Server error" });
        }
    }

    if (req.method === "POST") {
        try {
            const { name, price } = req.body;
            const cleanedName = typeof name === "string" ? name.trim() : "";
            if (!cleanedName) return res.status(400).json({ success: false, error: "Name is required" });

            const parsedPrice = Number(price);
            if (Number.isNaN(parsedPrice)) {
                return res.status(400).json({ success: false, error: "Price must be a number" });
            }

            const newItem = new Item({ name: cleanedName, price: parsedPrice });
            await newItem.save();
            return res.status(201).json({ success: true, data: newItem });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ success: false, error: "Create failed" });
        }
    }

    res.setHeader("Allow", ["GET", "POST"]);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
}
