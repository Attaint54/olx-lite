import axios from "axios";

async function getProduct(id: string) {
  const res = await axios.get(`https://dummyjson.com/products/${id}`);
  return res.data;
}

export default async function ProductPage({
  params,
}: {
  params: { id: string };
}) {
  const product = await getProduct(params.id);

  return (
    <div className="max-w-5xl mx-auto p-6">

      <img
        src={product.thumbnail}
        className="w-full h-[400px] object-cover rounded-xl"
      />

      <h1 className="text-3xl font-bold mt-4">
        {product.title}
      </h1>

      <p className="text-gray-600 mt-2">
        {product.description}
      </p>

      <h2 className="text-2xl font-bold text-green-600 mt-4">
        ${product.price}
      </h2>

    </div>
  );
}