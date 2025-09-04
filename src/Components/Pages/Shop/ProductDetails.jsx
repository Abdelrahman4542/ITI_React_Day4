import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = React.useState(null);
  const [loading, setLoading] = React.useState(false);

  useEffect(() => {
    async function fetchProduct() {
      setLoading(true);
      const res = await axios.get(`https://dummyjson.com/products/${id}`);
      setProduct(res.data);
      setLoading(false);
    }
    fetchProduct();
  }, [id]);

  if (loading) return <div style={{ textAlign: "center" }}>Loading...</div>;
  if (!product) return null;

  return (
    <div
      style={{
        maxWidth: "1000px",
        margin: "30px auto",
        padding: "20px",
        background: "#fff",
        borderRadius: "12px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* صورة المنتج + باقي الصور */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "30px",
          alignItems: "start",
        }}
      >
        {/* الصور */}
        <div style={{ textAlign: "center" }}>
          <img
            src={product.thumbnail}
            alt={product.title}
            style={{
              maxWidth: "100%",
              borderRadius: "10px",
              marginBottom: "20px",
            }}
          />
          {product.images && product.images.length > 0 && (
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              {product.images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  style={{
                    width: "80px",
                    height: "80px",
                    objectFit: "cover",
                    borderRadius: "8px",
                    border: "1px solid #ddd",
                    cursor: "pointer",
                    transition: "0.3s",
                  }}
                  onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
                  onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
                />
              ))}
            </div>
          )}
        </div>

        {/* تفاصيل المنتج */}
        <div>
          <h1 style={{ fontSize: "28px", marginBottom: "10px" }}>
            {product.title}
          </h1>
          <p style={{ fontSize: "16px", color: "#555", marginBottom: "20px" }}>
            {product.description}
          </p>
          <h2 style={{ color: "#0077ff", marginBottom: "20px" }}>
            ${product.price}
          </h2>

          <div style={{ fontSize: "15px", lineHeight: "1.8" }}>
            <p>
              <strong>Brand:</strong> {product.brand}
            </p>
            <p>
              <strong>Category:</strong> {product.category}
            </p>
            <p>
              <strong>Rating:</strong> ⭐ {product.rating}/5
            </p>
            <p>
              <strong>Stock:</strong> {product.stock} units
            </p>
            <p>
              <strong>SKU:</strong> {product.sku}
            </p>
          </div>

          {product.tags && product.tags.length > 0 && (
            <div style={{ marginTop: "15px" }}>
              <strong>Tags:</strong>
              <div style={{ marginTop: "10px" }}>
                {product.tags.map((tag, index) => (
                  <span
                    key={index}
                    style={{
                      display: "inline-block",
                      marginRight: "10px",
                      padding: "6px 12px",
                      backgroundColor: "#f3f6f9",
                      borderRadius: "20px",
                      fontSize: "14px",
                      color: "#333",
                      boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          <button
            style={{
              marginTop: "25px",
              padding: "12px 20px",
              background: "#0077ff",
              color: "#fff",
              fontSize: "16px",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              transition: "0.3s",
            }}
            onMouseOver={(e) => (e.currentTarget.style.background = "#005ecc")}
            onMouseOut={(e) => (e.currentTarget.style.background = "#0077ff")}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
