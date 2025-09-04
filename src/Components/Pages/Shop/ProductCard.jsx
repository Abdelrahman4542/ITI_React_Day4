import React from "react";
import { Link } from "react-router";

export default function ProductCard({ product }) {
  return (
    <Link
      to={`/product/${product.id}`}
      className="flex flex-col gap-3 p-4 border-green-900 border-2 rounded-2xl shadow-2xl bg-white"
    >
      <img
        src={product.thumbnail}
        alt={product.title}
        className="w-full h-48 object-contain rounded-lg bg-gray-50"
      />
      <h2 className="text-lg font-bold text-green-900">{product.title}</h2>
      <p className="text-sm text-gray-600 line-clamp-2">{product.description}</p>
      <p className="text-lg font-semibold text-green-700">${product.price}</p>
    </Link>
  );
}
