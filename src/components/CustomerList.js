
// frontend/src/components/CustomerList.js
import React from "react";
import api from "../services/api";

function CustomerList({ customers, fetchCustomers, setEditingCustomer }) {
  const handleDelete = async (id) => {
    if (window.confirm("Delete this customer?")) {
      await api.delete(`/customers/${id}`);
      fetchCustomers();
    }
  };

  return (
    <div style={{ overflowX: "auto" }}>
      <table className="customer-table" style={{ width: "100%", borderCollapse: "collapse", marginBottom: "30px" }}>
        <thead>
          <tr style={{ backgroundColor: "#007bff", color: "#fff" }}>
            <th style={{ padding: "12px 15px" }}>Name</th>
            <th style={{ padding: "12px 15px" }}>Email</th>
            <th style={{ padding: "12px 15px" }}>Phone</th>
            <th style={{ padding: "12px 15px" }}>Address</th>
            <th style={{ padding: "12px 15px" }}>Pincode</th>
            <th style={{ padding: "12px 15px" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.map(c => (
            <tr key={c._id} style={{ borderBottom: "1px solid #ddd" }}>
              <td style={{ padding: "12px 15px" }}>{c.name}</td>
              <td style={{ padding: "12px 15px" }}>{c.email}</td>
              <td style={{ padding: "12px 15px" }}>{c.phone}</td>
              <td style={{ padding: "12px 15px" }}>{c.address}</td>
              <td style={{ padding: "12px 15px" }}>{c.pincode}</td>
              <td style={{ padding: "12px 15px" }}>
                <button 
                  onClick={() => setEditingCustomer(c)} 
                  style={{ padding: "6px 10px", borderRadius: "5px", backgroundColor: "#007bff", color: "#fff", border: "none", cursor: "pointer", marginRight: "5px" }}
                >
                  Edit
                </button>
                <button 
                  onClick={() => handleDelete(c._id)} 
                  style={{ padding: "6px 10px", borderRadius: "5px", backgroundColor: "#dc3545", color: "#fff", border: "none", cursor: "pointer" }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CustomerList;
