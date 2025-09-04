import axios from "axios";
import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css"; // ملف CSS جديد

export default function Sidebar() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    async function getCategories() {
      let { data } = await axios.get("https://dummyjson.com/products/categories");
      setCategories(data);
    }
    getCategories();
  }, []);

  return (
    <aside className="sidebar">
      <h2 className="sidebar-title">Categories</h2>
      <div className="sidebar-links">
        {categories.map((category, i) => (
          <NavLink
            key={i}
            to={`/shop/${category.slug || category}`}
            className={({ isActive }) =>
              isActive ? "sidebar-link active" : "sidebar-link"
            }
          >
            {category.name || category}
          </NavLink>
        ))}
      </div>
    </aside>
  );
}
