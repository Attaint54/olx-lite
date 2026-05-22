export default function Header() {
    return (
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
  
          <div className="text-3xl font-bold text-[#3a77ff]">
            OLX
          </div>
  
          <div className="hidden md:flex flex-1 mx-6">
            <input
              type="text"
              placeholder="Find Cars, Mobile Phones and more..."
              className="w-full border-2 border-black px-4 py-3 rounded-l-md outline-none"
            />
  
            <button className="bg-black text-white px-6 rounded-r-md">
              Search
            </button>
          </div>
  
          <button className="font-bold underline">
            Login
          </button>
  
        </div>
      </header>
    );
  }