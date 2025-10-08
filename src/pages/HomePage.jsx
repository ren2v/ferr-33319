// src/pages/HomePage.jsx
import React from "react";
import { products } from "../data/products";

export default function HomePage({ onViewAll, addToCart }) {
  const featuredProducts = products.slice(0, 3); // muestra los primeros 3 productos

  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold text-blue-800 mb-2">
        Bienvenido a Ferretería BBB!
      </h1>
      <p className="text-gray-700 mb-8">
        Todo lo que necesitas para tu hogar y taller, desde Providencia con los mejores precios.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-8">
        {featuredProducts.map((product) => (
          <div
            key={product.id}
            className="bg-white shadow-md rounded-lg p-4 flex flex-col items-center"
          >
            <img
              src={product.image || "/placeholder.png"}
              alt={product.name}
              className="w-32 h-32 object-contain mb-3"
            />
            <h3 className="font-semibold text-lg">{product.name}</h3>
            <p className="text-gray-600 mb-2">${product.price}</p>
            <button
              onClick={() => addToCart(product)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
            >
              Añadir al carrito
            </button>
          </div>
        ))}
      </div>

      <button
        onClick={onViewAll}
        className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-lg font-semibold"
      >
        Ver todos los productos
      </button>
    </div>
  );
}
