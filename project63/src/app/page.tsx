"use client";
import React from "react";

const product = {
  id: 1,
  name: "physics book",
  price: "PKR 12,000",
  img: "/bb.jpeg", // apni image public folder me daal dein
};

const HomePage = () => {
  return (
    <main className="min-h-screen bg-gradient-to-r from-purple-200 via-pink-100 to-white px-6 py-12 flex items-center justify-center">
      <div className="backdrop-blur-md bg-white/70 border border-purple-300 rounded-2xl shadow-xl p-10 flex flex-col md:flex-row items-center gap-10 max-w-5xl w-full">
        
        {/* Image Left */}
        <div className="flex-1 flex justify-center">
          <img
            src={product.img}
            alt={product.name}
            className="w-full max-w-sm rounded-xl shadow-lg"
          />
        </div>

        {/* Text Right */}
        <div className="flex-1">
          <h1 className="text-5xl font-extrabold text-purple-800 mb-6">
            {product.name}
          </h1>
          <p className="text-gray-700 text-xl mb-6">{product.price}</p>
          <button className="bg-purple-700 text-white px-8 py-3 rounded-lg text-lg hover:bg-purple-900 transition">
            Buy Now
          </button>
        </div>
      </div>
    </main>
  );
};

export default HomePage;
