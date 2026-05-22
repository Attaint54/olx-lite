import Header from "../components/Header";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import Products from "../components/Products";

export default function Home() {
  return (
    <main className="bg-[#f2f4f5] min-h-screen">
      <Header />
      <Hero />
      <Categories />
      <Products />
    </main>
  );
}