import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Shop/Sidebar";
import "./Shop.css"; // استدعاء ملف الـ CSS

export default function Shop() {
  return (
    <section className="shop-container">
      {/* العنوان */}
      <h1 className="shop-title">🛍️ Our Shop</h1>
      <p className="shop-subtitle">
        Discover the best products with amazing deals. Browse categories or
        search directly to find what you need.
      </p>

      <div className="shop-content">
        {/* Sidebar */}
        <aside className="shop-sidebar">
          <Sidebar />
        </aside>

        {/* منطقة المنتجات */}
        <section className="shop-products">
          <Outlet />
        </section>
      </div>
    </section>
  );
}
