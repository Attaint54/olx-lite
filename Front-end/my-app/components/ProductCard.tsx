type ProductProps = {
  product: {
    id: number;
    title: string;
    description: string;
    price: number;
    thumbnail: string;
    category: string;
    rating: number;
  };
};

export default function ProductCard({ product }: ProductProps) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow hover:shadow-xl transition">

      <img
        src={product.thumbnail}
        alt={product.title}
        className="w-full h-52 object-cover"
      />

      <div className="p-4">

        <h2 className="text-2xl font-bold text-green-700">
          ${product.price}
        </h2>

        <h3 className="font-semibold mt-2">
          {product.title}
        </h3>

        <p className="text-gray-500 text-sm mt-2">
          {product.description}
        </p>

      </div>

    </div>
  );
}