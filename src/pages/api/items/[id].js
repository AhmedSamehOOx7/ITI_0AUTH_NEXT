import mongoose from "mongoose";
import dbConnect from "../../../lib/mongoose";
import Item from "../../../models/Item";

export default async function handler(req, res) {
    await dbConnect();

    const { id } = req.query;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ success: false, error: "Invalid item id" });
    }

    if (req.method === "GET") {
        try {
            const item = await Item.findById(id).lean();
            if (!item) return res.status(404).json({ success: false, error: "Item not found" });
            return res.status(200).json({ success: true, data: item });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ success: false, error: "Server error" });
        }
    }

    if (req.method === "PUT") {
        try {
            const { name, price } = req.body;
            const updatePayload = {};

            if (name !== undefined) {
                const cleanedName = typeof name === "string" ? name.trim() : "";
                if (!cleanedName) return res.status(400).json({ success: false, error: "Name is required" });
                updatePayload.name = cleanedName;
            }

            if (price !== undefined) {
                const parsedPrice = Number(price);
                if (Number.isNaN(parsedPrice)) {
                    return res.status(400).json({ success: false, error: "Price must be a number" });
                }
                updatePayload.price = parsedPrice;
            }

            const updatedItem = await Item.findByIdAndUpdate(id, updatePayload, {
                new: true,
                runValidators: true,
            });

            if (!updatedItem) return res.status(404).json({ success: false, error: "Item not found" });
            return res.status(200).json({ success: true, data: updatedItem });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ success: false, error: "Update failed" });
        }
    }

    if (req.method === "DELETE") {
        try {
            const deletedItem = await Item.findByIdAndDelete(id);
            if (!deletedItem) return res.status(404).json({ success: false, error: "Item not found" });
            return res.status(200).json({ success: true, data: deletedItem });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ success: false, error: "Delete failed" });
        }
    }

    res.setHeader("Allow", ["GET", "PUT", "DELETE"]);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
}
