import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Items from "./Items";
import ItemDetail from "./ItemDetail";
import { DataProvider } from "../state/DataContext";

function App() {
  const navStyle = {
    padding: "1rem 2rem",
    backgroundColor: "#fff",
    borderBottom: "1px solid #e2e8f0",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    fontFamily: "system-ui, sans-serif"
  };

  const linkStyle = {
    textDecoration: "none",
    color: "#4a5568",
    fontWeight: "600",
    fontSize: "1rem"
  };

  const mainContainerStyle = {
    minHeight: "100vh",
    backgroundColor: "#f8fafc",
    paddingBottom: "2rem"
  };

  return (
    <div style={mainContainerStyle}>
      <DataProvider>
        <nav style={navStyle}>
          <Link to="/" style={linkStyle}>
            Home
          </Link>
          <div style={{ fontSize: "0.875rem", color: "#a0aec0" }}>
            Engineering Assessment
          </div>
        </nav>
        
        <main style={{ padding: "0 1rem" }}>
          <Routes>
            <Route path="/" element={<Items />} />
            <Route path="/items/:id" element={<ItemDetail />} />
          </Routes>
        </main>
      </DataProvider>
    </div>
  );
}

export default App;