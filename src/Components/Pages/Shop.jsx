import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Shop/Sidebar";
import "./Shop.css"; 

export default function Shop() {
  return (
    <section className="shop-container">
      {}
      <h1 className="shop-title">🛍️ Our Shop</h1>
      <p className="shop-subtitle">
        Discover the best products with amazing deals. Browse categories or
        search directly to find what you need.
      </p>

      <div className="shop-content">
        {}
        <aside className="shop-sidebar">
          <Sidebar />
        </aside>

        {}
        <section className="shop-products">
          <Outlet />
        </section>
      </div>
    </section>
  );
}
