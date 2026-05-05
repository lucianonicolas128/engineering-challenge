import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function ItemDetail() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);

    fetch("/api/items/" + id, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(res)))
      .then((data) => {
        setItem(data);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          navigate("/");
        }
      });

    return () => controller.abort();
  }, [id, navigate]);

  const containerStyle = {
    maxWidth: "600px",
    margin: "2rem auto",
    padding: "2rem",
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
    fontFamily: "system-ui, sans-serif",
  };

  const backButtonStyle = {
    display: "inline-block",
    marginBottom: "1.5rem",
    color: "#3182ce",
    textDecoration: "none",
    fontSize: "0.875rem",
    fontWeight: "500",
    cursor: "pointer",
  };

  const detailBoxStyle = {
    padding: "1.5rem",
    backgroundColor: "#f7fafc",
    borderRadius: "8px",
    border: "1px solid #edf2f7",
  };

  if (loading) {
    return (
      <div style={containerStyle}>
        <p style={{ color: "#718096" }}>Loading details...</p>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <span onClick={() => navigate(-1)} style={backButtonStyle}>
        &larr; Back to list
      </span>

      <div style={detailBoxStyle}>
        <h2
          style={{ margin: "0 0 1rem 0", color: "#1a202c", fontSize: "1.5rem" }}
        >
          {item.name}
        </h2>
        <div style={{ display: "grid", gap: "0.5rem", color: "#4a5568" }}>
          <p style={{ margin: 0 }}>
            <strong style={{ color: "#2d3748" }}>Category:</strong>{" "}
            {item.category}
          </p>
          <p style={{ margin: 0 }}>
            <strong style={{ color: "#2d3748" }}>Price:</strong>
            <span
              style={{
                color: "#38a169",
                fontWeight: "600",
                marginLeft: "0.5rem",
              }}
            >
              ${item.price}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default ItemDetail;
