import mongoose from "mongoose";

const ItemSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        price: { type: Number, default: 0 },
    },
    { timestamps: true }
);

// Prevent model overwrite upon hot-reload in development
const Item = mongoose.models.Item || mongoose.model("Item", ItemSchema);

export default Item;
