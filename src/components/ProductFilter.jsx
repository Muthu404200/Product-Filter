import React, { useState, useMemo } from "react";
import Product from "./Product.json"; // Adjust path as needed

export default function ProductFilter() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Filter products based on category and search term
  const filteredItems = useMemo(() => {
    return Product.filter((item) => {
      const matchesCategory =
        selectedCategory === "all" || item.category === selectedCategory;

      const matchesSearch = item.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  return (
    <div className="max-w-screen-xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-6">All Products</h1>

      {/* Search Bar */}
      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full max-w-md px-4 py-2 border rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-red-600"
        />
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-3 mb-8">
        <button
          className={`px-4 py-2 rounded transition ${
            selectedCategory === "all"
              ? "bg-red-700 text-white"
              : "bg-red-600 text-white hover:bg-red-700"
          }`}
          onClick={() => setSelectedCategory("all")}
        >
          All Products
        </button>
        <button
          className={`px-4 py-2 rounded transition ${
            selectedCategory === "men's clothing"
              ? "bg-red-700 text-white"
              : "bg-red-600 text-white hover:bg-red-700"
          }`}
          onClick={() => setSelectedCategory("men's clothing")}
        >
          Men's Clothing
        </button>
        <button
          className={`px-4 py-2 rounded transition ${
            selectedCategory === "women's clothing"
              ? "bg-red-700 text-white"
              : "bg-red-600 text-white hover:bg-red-700"
          }`}
          onClick={() => setSelectedCategory("women's clothing")}
        >
          Women's Clothing
        </button>
        <button
          className={`px-4 py-2 rounded transition ${
            selectedCategory === "jewelery"
              ? "bg-red-700 text-white"
              : "bg-red-600 text-white hover:bg-red-700"
          }`}
          onClick={() => setSelectedCategory("jewelery")}
        >
          Jewelry
        </button>
        <button
          className={`px-4 py-2 rounded transition ${
            selectedCategory === "electronics"
              ? "bg-red-700 text-white"
              : "bg-red-600 text-white hover:bg-red-700"
          }`}
          onClick={() => setSelectedCategory("electronics")}
        >
          Electronics
        </button>
      </div>

      {/* Products Grid */}
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {filteredItems.length ? (
          filteredItems.map((product) => (
            <div
              key={product.id}
              className="bg-white border rounded-lg shadow hover:shadow-lg transition"
            >
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-60 object-contain p-4"
              />
              <div className="p-4">
                <h2 className="text-sm font-semibold text-gray-800 mb-2">
                  {product.title.length > 40
                    ? product.title.slice(0, 40) + "..."
                    : product.title}
                </h2>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-gray-500">{product.category}</span>
                  <span className="text-sm font-bold text-blue-700">
                    ${product.price}
                  </span>
                </div>
                <div className="text-xs text-gray-600">
                  Rating: {product.rating.rate} ⭐ ({product.rating.count})
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center col-span-full">No products found.</p>
        )}
      </div>
    </div>
  );
}
