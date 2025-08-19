

import React, { useState, useEffect } from "react";
import api from "../services/api";
import "../CustomerForm.css";

function CustomerForm({ fetchCustomers, editingCustomer, setEditingCustomer }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    pincode: "",
  });

  useEffect(() => {
    if (editingCustomer) setForm(editingCustomer);
  }, [editingCustomer]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingCustomer) {
      await api.put(`/customers/${editingCustomer._id}`, form);
      setEditingCustomer(null);
    } else {
      await api.post("/customers", form);
    }
    setForm({ name: "", email: "", phone: "", address: "", pincode: "" });
    fetchCustomers();
  };

  return (
    <div className="customer-form-container">
      <h2>{editingCustomer ? "Edit Customer" : "Add New Customer"}</h2>
      <form className="customer-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label>Name</label>
            <input name="name" value={form.name} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} required />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Phone</label>
            <input name="phone" value={form.phone} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Pincode</label>
            <input name="pincode" value={form.pincode} onChange={handleChange} required />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group full-width">
            <label>Address</label>
            <input name="address" value={form.address} onChange={handleChange} required />
          </div>
        </div>

        <button type="submit">{editingCustomer ? "Update Customer" : "Save Customer"}</button>
      </form>
    </div>
  );
}

export default CustomerForm;


