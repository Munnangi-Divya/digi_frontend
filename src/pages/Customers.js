


// frontend/src/pages/Customers.js

// frontend/src/pages/Customers.js
import React, { useState, useEffect, useRef } from "react";
import CustomerForm from "../components/CustomerForm";
import CustomerList from "../components/CustomerList";
import Navbar from "../components/Navbar";
import api from "../services/api";

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [search, setSearch] = useState("");
  const formRef = useRef(null);

  // Fetch customers from backend
  const fetchCustomers = async (searchTerm = "") => {
    try {
      const res = await api.get(`/customers?search=${searchTerm}`);
      setCustomers(res.data);
    } catch (error) {
      console.error("Error fetching customers:", error);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleAddCustomer = () => {
    setEditingCustomer(null);
    formRef.current.scrollIntoView({ behavior: "smooth" });
  };

  const handleLogout = () => {
    localStorage.removeItem("token"); // clear JWT or auth token
    window.location.href = "/login";
  };

  const downloadReport = (period) => {
    window.open(`https://digi-backend-d52j.onrender.com/api/customers/report/${period}`, "_blank");
  };

  return (
    <>
      {/* Full-width Navbar */}
      <Navbar
        search={search}
        setSearch={(value) => {
          setSearch(value);
          fetchCustomers(value);
        }}
        onAddCustomer={handleAddCustomer}
        onLogout={handleLogout}
      />

      {/* Centered page content */}
      <div style={{ maxWidth: "1000px", margin: "auto", padding: "20px" }}>
        
        {/* Subtitle */}
        <p style={{ color: "#555", marginBottom: "20px" }}>
          Add, Edit, Delete, and Search Customers Easily
        </p>

        {/* Report Buttons */}
        <div style={{ marginBottom: "30px" }}>
          <button
            onClick={() => downloadReport("weekly")}
            style={{
              marginRight: "10px",
              padding: "8px 12px",
              borderRadius: "5px",
              background: "#17a2b8",
              color: "#fff",
              border: "none",
              cursor: "pointer"
            }}
          >
            Download Weekly Report
          </button>
          <button
            onClick={() => downloadReport("monthly")}
            style={{
              padding: "8px 12px",
              borderRadius: "5px",
              background: "#ffc107",
              color: "#fff",
              border: "none",
              cursor: "pointer"
            }}
          >
            Download Monthly Report
          </button>
        </div>

        {/* Customer Form */}
        <div ref={formRef} style={{ marginBottom: "30px" }}>
          <CustomerForm
            fetchCustomers={fetchCustomers}
            editingCustomer={editingCustomer}
            setEditingCustomer={setEditingCustomer}
          />
        </div>

        {/* Customer List */}
        <CustomerList
          customers={customers}
          fetchCustomers={fetchCustomers}
          setEditingCustomer={setEditingCustomer}
        />
      </div>
    </>
  );
}

export default Customers;

