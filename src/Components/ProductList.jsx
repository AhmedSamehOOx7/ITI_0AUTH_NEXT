import Image from "next/image";
import Link from "next/link";

export default function ProductsList({ products }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
      {products.map((product) => (
        <div key={product.id} className="bg-white border text-center border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
          <Image
            width={200}
            height={200}
            src={product.thumbnail}
            alt={product.title}
            className="w-full h-48 object-cover rounded-xl mb-4"
          />

          <h2 className="font-semibold text-lg text-gray-800 line-clamp-1">
            {product.title}
          </h2>

          <p className="text-indigo-500 font-bold mt-2 text-xl">
            ${product.price}
          </p>

          <Link
            href={`/Products/${product.id}`}
            className="bg-indigo-50 text-indigo-700 hover:bg-indigo-600 hover:text-white transition-colors px-5 py-2.5 rounded-xl inline-block mt-4 font-medium w-full text-center"
          >
            View Details
          </Link>
        </div>
      ))}
    </div>
  );
}
