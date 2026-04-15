import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";

function Header({ products }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [results, setResults] = useState([]);
  const [trending, setTrending] = useState([]);
  const navigate = useNavigate();

  // 🔍 Fetch trending searches from backend
  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/trending");
        const data = await res.json();
        setTrending(data.map(item => item.query)); // only query field
      } catch (err) {
        console.error("Error fetching trending:", err);
      }
    };
    fetchTrending();
  }, []);

  // 🔍 Filter products locally for suggestions
  useEffect(() => {
    if (!products) return;
    if (searchQuery.trim() === "") {
      setResults([]);
    } else {
      setResults(
        products.filter((p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
    }
  }, [searchQuery, products]);

  // ✅ Save search to backend
  const handleSearch = async () => {
    if (!searchQuery) return;
    try {
      await fetch("http://localhost:5000/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: searchQuery }),
      });
      navigate(`/products?search=${searchQuery}`); // redirect to products page
    } catch (err) {
      console.error("Error saving search:", err);
    }
  };

  return (
    <header className="bg-white shadow-md w-full">
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-3">

        {/* Top Row: Logo + Menu */}
        <div className="h-16 flex items-center justify-between">
          <h1 className="text-xl md:text-2xl font-semibold tracking-wide text-green-800">
            🌿 Shree Dadhimati Ayurvedic Store
          </h1>

          <nav className="flex items-center gap-6">
            <NavLink to="/" className={({ isActive }) =>
              isActive ? "text-green-800 font-bold" : "hover:text-green-700 transition"}>Home</NavLink>
            <NavLink to="/about" className={({ isActive }) =>
              isActive ? "text-green-800 font-bold" : "hover:text-green-700 transition"}>About</NavLink>
            <NavLink to="/contact" className={({ isActive }) =>
              isActive ? "text-green-800 font-bold" : "hover:text-green-700 transition"}>Contact</NavLink>
            <NavLink to="/products" className={({ isActive }) =>
              isActive ? "text-green-800 font-bold" : "hover:text-green-700 transition"}>Products</NavLink>
            <NavLink to="/offers" className={({ isActive }) =>
              isActive ? "text-green-800 font-bold" : "hover:text-green-700 transition"}>Offers</NavLink>
            <a href="https://wa.me/919783865031" target="_blank" rel="noopener noreferrer"
              className="bg-green-700 text-white px-4 py-2 rounded-full hover:bg-green-800 transition">💬 WhatsApp</a>
          </nav>
        </div>

       
      </div>
    </header>
  );
}

export default Header;
