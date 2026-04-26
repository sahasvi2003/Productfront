import React from "react";
import "./ProductList.css";

function ProductList({ products, onEdit, onDelete, loading }) {
  if (loading) return <div className="loading">Loading products...</div>;
  if (products.length === 0) return <div className="empty">📦 No products yet. Add your first one above!</div>;

  return (
    <div className="list-section">
      <h2>🛍️ All Products ({products.length})</h2>
      <div className="products-grid">
        {products.map((p) => (
          <div key={p._id} className="product-card">
            <div className="card-header">
              <span className="supplier-tag">🏭 {p.supplier}</span>
              <div className="card-actions">
                <button className="btn-edit" onClick={() => onEdit(p)}>Edit</button>
                <button className="btn-delete" onClick={() => onDelete(p._id)}>Delete</button>
              </div>
            </div>
            <h3>{p.name}</h3>
            <p className="desc">{p.description}</p>
            <div className="card-footer">
              <span className="price">${Number(p.price).toFixed(2)}</span>
              <span className="qty">Stock: {p.quantity}</span>
            </div>
            <div className="date">Added: {new Date(p.createdAt).toLocaleDateString()}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
