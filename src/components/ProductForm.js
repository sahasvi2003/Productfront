import React, { useState, useEffect } from "react";
import "./ProductForm.css";

const EMPTY = { name: "", description: "", price: "", quantity: "", supplier: "" };

function ProductForm({ onSubmit, editProduct, onCancelEdit }) {
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState("");

  useEffect(() => {
    setForm(editProduct ? {
      name: editProduct.name,
      description: editProduct.description,
      price: editProduct.price,
      quantity: editProduct.quantity,
      supplier: editProduct.supplier,
    } : EMPTY);
  }, [editProduct]);

  const handleChange = (e) => { setForm({ ...form, [e.target.name]: e.target.value }); setError(""); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.description || form.price === "" || form.quantity === "" || !form.supplier) {
      setError("All fields are required."); return;
    }
    try {
      await onSubmit({ ...form, price: Number(form.price), quantity: Number(form.quantity) });
      setForm(EMPTY);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong.");
    }
  };

  return (
    <div className="form-card">
      <h2>{editProduct ? "✏️ Edit Product" : "➕ Add New Product"}</h2>
      {error && <div className="form-error">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Product Name</label>
          <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Laptop Pro" />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea name="description" value={form.description} onChange={handleChange} rows={3} placeholder="Product description..." />
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Price ($)</label>
            <input name="price" type="number" value={form.price} onChange={handleChange} placeholder="0.00" min="0" step="0.01" />
          </div>
          <div className="form-group">
            <label>Quantity</label>
            <input name="quantity" type="number" value={form.quantity} onChange={handleChange} placeholder="0" min="0" />
          </div>
        </div>
        {/* ✅ NEW FIELD */}
        <div className="form-group">
          <label>Supplier</label>
          <input name="supplier" value={form.supplier} onChange={handleChange} placeholder="e.g. Dell Inc." />
        </div>
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">{editProduct ? "Update" : "Add Product"}</button>
          {editProduct && <button type="button" className="btn btn-secondary" onClick={onCancelEdit}>Cancel</button>}
        </div>
      </form>
    </div>
  );
}

export default ProductForm;
