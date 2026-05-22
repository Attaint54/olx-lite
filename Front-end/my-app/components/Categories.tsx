const categories = [
  "Mobiles",
  "Cars",
  "Bikes",
  "Electronics",
  "Fashion",
  "Furniture",
  "Pets",
  "Books",
];

export default function Categories() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-12">

      <h2 className="text-3xl font-bold mb-8">
        Categories
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">

        {categories.map((item, index) => (
          <div
            key={index}
            className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition text-center cursor-pointer"
          >
            <div className="text-4xl mb-2">
              📦
            </div>

            <h3 className="font-semibold">
              {item}
            </h3>
          </div>
        ))}

      </div>

    </section>
  );
}