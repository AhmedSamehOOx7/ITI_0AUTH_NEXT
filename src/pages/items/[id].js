import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export default function ItemDetailsPage() {
    const router = useRouter();
    const { id } = router.query;

    const [item, setItem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!id) return;

        async function fetchItem() {
            setLoading(true);
            setError("");

            try {
                const res = await fetch(`/api/items/${id}`);
                const json = await res.json();

                if (!res.ok) {
                    setError(json.error || "Failed to load item");
                    setItem(null);
                    return;
                }

                setItem(json.data);
            } catch (err) {
                console.error(err);
                setError("Failed to load item");
                setItem(null);
            } finally {
                setLoading(false);
            }
        }

        fetchItem();
    }, [id]);

    return (
        <main className="max-w-3xl mx-auto my-12 px-6 font-sans">
            <div className="bg-white shadow-xl rounded-3xl p-10 border border-gray-100">
                <div className="mb-8">
                    <Link href="/items" className="text-indigo-600 font-semibold hover:text-indigo-800 transition flex items-center gap-2">
                        &larr; Back to Items
                    </Link>
                </div>
                
                <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 mb-2">Item Details</h1>
                <p className="text-gray-500 mb-8 text-lg">Detailed view for a single item.</p>

                {loading && <div className="text-center p-10 text-indigo-500 font-bold text-xl animtae-pulse">Loading...</div>}
                
                {error && <div className="bg-red-50 text-red-600 p-4 rounded-xl font-medium">{error}</div>}

                {!loading && !error && item && (
                    <article className="bg-slate-50 border border-gray-100 rounded-2xl p-8">
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">{item.name}</h2>
                        
                        <div className="space-y-4 text-lg">
                            <p className="flex flex-col sm:flex-row sm:items-center gap-2">
                                <span className="font-bold text-gray-400 uppercase text-sm tracking-wider w-24">ID</span> 
                                <span className="text-gray-800 break-all">{item._id}</span>
                            </p>
                            <p className="flex flex-col sm:flex-row sm:items-center gap-2">
                                <span className="font-bold text-gray-400 uppercase text-sm tracking-wider w-24">Price</span> 
                                <span className="text-indigo-600 font-black text-2xl">${Number(item.price || 0).toFixed(2)}</span>
                            </p>
                            <div className="pt-4 mt-4 border-t border-gray-200 space-y-2">
                                <p className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm">
                                    <span className="font-bold text-gray-400 uppercase tracking-wider w-24">Created</span> 
                                    <span className="text-gray-600">{new Date(item.createdAt).toLocaleString()}</span>
                                </p>
                                <p className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm">
                                    <span className="font-bold text-gray-400 uppercase tracking-wider w-24">Updated</span> 
                                    <span className="text-gray-600">{new Date(item.updatedAt).toLocaleString()}</span>
                                </p>
                            </div>
                        </div>
                    </article>
                )}
            </div>
        </main>
    );
}
