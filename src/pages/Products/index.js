import ProductsList from "../../Components/ProductList";

export default function Products({ products }) {
  return (
    <div className="container mx-auto p-6 md:p-12 mb-10">
      <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 mb-8 pl-6">
        Our Products
      </h1>
      <ProductsList products={products} />
    </div>
  );
}

export async function getStaticProps() {
  const response = await fetch("https://dummyjson.com/products");
  const data = await response.json();
  return {
    props: {
      products: data.products,
    },
    revalidate: 60,
  };
}
