import Link from "next/link";
import { useEffect, useState } from "react";

const emptyForm = { name: "", price: "" };

export default function ItemsPage() {
    const [items, setItems] = useState([]);
    const [form, setForm] = useState(emptyForm);
    const [editingId, setEditingId] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    async function fetchItems() {
        try {
            const res = await fetch("/api/items");
            const json = await res.json();
            setItems(json.data || []);
        } catch (err) {
            console.error(err);
            setMessage("Failed to load items");
        }
    }

    useEffect(() => {
        fetchItems();
    }, []);

    function onInputChange(e) {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    }

    function startEdit(item) {
        setEditingId(item._id);
        setForm({ name: item.name, price: String(item.price ?? "") });
        setMessage("");
    }

    function cancelEdit() {
        setEditingId("");
        setForm(emptyForm);
        setMessage("");
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setLoading(true);
        setMessage("");

        try {
            const payload = {
                name: form.name,
                price: form.price === "" ? 0 : Number(form.price),
            };

            let res;
            if (editingId) {
                res = await fetch(`/api/items/${editingId}`, {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload),
                });
            } else {
                res = await fetch("/api/items", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload),
                });
            }

            const json = await res.json();
            if (!res.ok) {
                setMessage(json.error || "Request failed");
                return;
            }

            setMessage(editingId ? "Item updated" : "Item added");
            setForm(emptyForm);
            setEditingId("");
            await fetchItems();
        } catch (err) {
            console.error(err);
            setMessage("Request failed");
        } finally {
            setLoading(false);
        }
    }

    async function handleDelete(id) {
        const confirmed = window.confirm("Delete this item?");
        if (!confirmed) return;

        setLoading(true);
        setMessage("");
        try {
            const res = await fetch(`/api/items/${id}`, { method: "DELETE" });
            const json = await res.json();
            if (!res.ok) {
                setMessage(json.error || "Delete failed");
                return;
            }

            setMessage("Item deleted");
            if (editingId === id) {
                setEditingId("");
                setForm(emptyForm);
            }
            await fetchItems();
        } catch (err) {
            console.error(err);
            setMessage("Delete failed");
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="max-w-4xl mx-auto my-10 px-6 font-sans">
            <div className="bg-white shadow-xl rounded-3xl p-8 border border-gray-100 mb-8">
                <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 mb-2">Items CRUD</h1>
                <p className="text-gray-500 mb-8 text-lg">Manage items stored in our database.</p>

                <form onSubmit={handleSubmit} className="grid gap-4 mb-4">
                    <input
                        name="name"
                        value={form.name}
                        onChange={onInputChange}
                        placeholder="Item name"
                        required
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow bg-slate-50"
                    />
                    <input
                        name="price"
                        value={form.price}
                        onChange={onInputChange}
                        placeholder="Price"
                        type="number"
                        step="0.01"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow bg-slate-50"
                    />
                    <div className="flex gap-4 mt-2">
                        <button type="submit" disabled={loading} className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-md hover:bg-indigo-700 transition disabled:opacity-50">
                            {editingId ? "Update Item" : "Add Item"}
                        </button>
                        {editingId && (
                            <button type="button" onClick={cancelEdit} disabled={loading} className="px-6 py-3 bg-gray-200 text-gray-700 font-bold rounded-xl hover:bg-gray-300 transition disabled:opacity-50">
                                Cancel
                            </button>
                        )}
                    </div>
                </form>

                {message && <p className="mt-4 p-3 rounded-lg bg-blue-50 text-blue-700 font-semibold">{message}</p>}
            </div>

            <div className="grid gap-4">
                {items.map((item) => (
                    <article
                        key={item._id}
                        className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
                    >
                        <div>
                            <strong className="text-xl text-gray-800">{item.name}</strong>
                            <div className="text-indigo-600 font-bold text-lg mt-1">${Number(item.price || 0).toFixed(2)}</div>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            <Link href={`/items/${item._id}`}>
                                <button type="button" disabled={loading} className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg font-medium hover:bg-blue-100 transition">Details</button>
                            </Link>
                            <button onClick={() => startEdit(item)} disabled={loading} className="px-4 py-2 bg-yellow-50 text-yellow-600 rounded-lg font-medium hover:bg-yellow-100 transition">Edit</button>
                            <button onClick={() => handleDelete(item._id)} disabled={loading} className="px-4 py-2 bg-red-50 text-red-600 rounded-lg font-medium hover:bg-red-100 transition">Delete</button>
                        </div>
                    </article>
                ))}
            </div>
        </main>
    );
}
