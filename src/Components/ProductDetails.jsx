import Image from "next/image";

export default function ProductDetails({ product }) {
  return (
    <div className="container mx-auto p-6 md:p-12 mb-8">
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row max-w-5xl mx-auto">
        <div className="md:w-1/2 p-8 flex justify-center items-center bg-slate-50">
          <Image
            width={400}
            height={400}
            src={product.thumbnail}
            alt={product.title}
            className="w-full h-auto object-cover rounded-2xl shadow-sm"
          />
        </div>

        <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          <span className="text-sm font-bold text-indigo-500 uppercase tracking-wider mb-2">Category: {product.category || 'General'}</span>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-6">
            {product.title}
          </h1>

          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            {product.description}
          </p>

          <div className="flex items-center space-x-4">
            <h2 className="text-4xl font-black text-indigo-600">
              ${product.price}
            </h2>
            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-bold">Instock</span>
          </div>
        </div>
      </div>
    </div>
  );
}
