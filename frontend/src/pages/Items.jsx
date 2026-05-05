import React, { useEffect, useState } from "react";
import { useData } from "../state/DataContext";
import { Link } from "react-router-dom";

function Items() {
  const { items, fetchItems, loading, error } = useData();
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    
    fetchItems({ q: searchTerm, signal: controller.signal }).catch(err => {
      if (err.name !== 'AbortError') console.error(err);
    });

    return () => controller.abort();
  }, [fetchItems, searchTerm]);

  const containerStyle = {
    maxWidth: '800px',
    margin: '2rem auto',
    padding: '1.5rem',
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    fontFamily: 'system-ui, sans-serif'
  };

  const inputStyle = {
    width: '100%',
    padding: '0.75rem 1rem',
    marginBottom: '1.5rem',
    borderRadius: '8px',
    border: '1px solid #e2e8f0',
    fontSize: '1rem',
    outline: 'none',
    boxSizing: 'border-box'
  };

  if (error) return (
    <div style={{ padding: '1rem', color: '#c53030', backgroundColor: '#fff5f5', borderRadius: '8px' }}>
      <strong>Error:</strong> {error}
    </div>
  );

  return (
    <div style={containerStyle}>
      <h1 style={{ fontSize: '1.8rem', fontWeight: '700', color: '#1a202c', marginBottom: '1.5rem' }}>
        Explore Items
      </h1>

      <input
        type="text"
        placeholder="Search by name..."
        style={inputStyle}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {loading && items.length === 0 ? (
        <div style={{ color: '#718096' }}>Loading items...</div>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {items.map((item) => (
            <li key={item.id} style={{ marginBottom: '0.75rem' }}>
              <Link 
                to={"/items/" + item.id}
                style={{
                  display: 'block',
                  padding: '1rem',
                  backgroundColor: '#f7fafc',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  color: '#2d3748',
                  fontWeight: '500',
                  border: '1px solid #edf2f7'
                }}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      )}

      {!loading && items.length === 0 && (
        <p style={{ textAlign: 'center', color: '#718096', marginTop: '2rem' }}>
          No results found for "{searchTerm}"
        </p>
      )}
    </div>
  );
}

export default Items;