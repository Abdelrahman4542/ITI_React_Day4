import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import ProductCard from "./ProductCard";

export default function Category() {
  let { category } = useParams(); 
  const [categoryProducts, setCategoryProducts] = useState([]);

  useEffect(() => {
    async function GetCategoryProducts() {
      let { data } = await axios.get(
        `https://dummyjson.com/products/category/${category}`
      );
      setCategoryProducts(data.products);
    }
    GetCategoryProducts();
  }, [category]);

  return (
    <div>
      <h2>{category}</h2>
      <div className="border-2 border-gray-700 w-full">
        {categoryProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
