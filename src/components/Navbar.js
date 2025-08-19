// frontend/src/components/Navbar.js
import React from "react";

function Navbar({ search, setSearch, onAddCustomer, onLogout }) {
  return (
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      padding: "10px 20px",
      backgroundColor:"skyblue",
      color: "#fff",
      marginBottom: "20px",
      borderRadius: "6px"
    }}>
      {/* Title */}
      <h2 style={{ margin: "5px 10px 5px 0" }}>Customer Management</h2>

      {/* Search bar */}
      <input
        type="text"
        placeholder="Search by name, email, phone..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "6px 10px",
          borderRadius: "5px",
          border: "none",
          flex: "1 1 300px",
          minWidth: "200px",
          margin: "5px 10px"
        }}
      />

      {/* Buttons */}
      <div style={{ display: "flex", gap: "10px", margin: "5px 0" }}>
        <button
          onClick={onAddCustomer}
          style={{
            padding: "6px 12px",
            borderRadius: "5px",
            border: "none",
            backgroundColor: "#28a745",
            color: "#fff",
            cursor: "pointer"
          }}
        >
          + Add Customer
        </button>
        <button
          onClick={onLogout}
          style={{
            padding: "6px 12px",
            borderRadius: "5px",
            border: "none",
            backgroundColor: "#dc3545",
            color: "#fff",
            cursor: "pointer"
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;
