import React, { useState, useEffect } from "react";
import { getProducts, createProduct, updateProduct, deleteProduct } from "./api";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editProduct, setEditProduct] = useState(null);
  const [message, setMessage] = useState(null);

  useEffect(() => { fetchProducts(); }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await getProducts();
      setProducts(res.data);
    } catch {
      showMessage("error", "Failed to load products. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 3000);
  };

  const handleSubmit = async (data) => {
    if (editProduct) {
      const res = await updateProduct(editProduct._id, data);
      setProducts(products.map((p) => (p._id === editProduct._id ? res.data : p)));
      setEditProduct(null);
      showMessage("success", "Product updated!");
    } else {
      const res = await createProduct(data);
      setProducts([res.data, ...products]);
      showMessage("success", "Product added!");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    try {
      await deleteProduct(id);
      setProducts(products.filter((p) => p._id !== id));
      showMessage("success", "Product deleted.");
    } catch {
      showMessage("error", "Failed to delete.");
    }
  };

  const totalValue = products.reduce((sum, p) => sum + p.price * p.quantity, 0);

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div>
            <h1>🛍️ Product Manager</h1>
            <p>MERN Stack Application</p>
          </div>
          <div className="stats">
            <div className="stat"><span className="num">{products.length}</span><span className="label">Products</span></div>
            <div className="stat"><span className="num">${totalValue.toFixed(0)}</span><span className="label">Total Value</span></div>
          </div>
        </div>
      </header>

      <main className="main">
        {message && (
          <div className={`toast toast-${message.type}`}>
            {message.type === "success" ? "✅" : "❌"} {message.text}
          </div>
        )}
        <ProductForm onSubmit={handleSubmit} editProduct={editProduct} onCancelEdit={() => setEditProduct(null)} />
        <ProductList products={products} loading={loading} onEdit={setEditProduct} onDelete={handleDelete} />
      </main>

      <footer className="footer">
        <p>MERN Stack Lab — React + Express + MongoDB + Node.js</p>
      </footer>
    </div>
  );
}

export default App;
