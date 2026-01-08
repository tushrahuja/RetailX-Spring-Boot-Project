import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import { getRole } from "../auth/auth";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addingToCart, setAddingToCart] = useState(null);
  const [addedToCart, setAddedToCart] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", description: "", price: "", stock: "" });
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(null);

  const isAdmin = getRole() === "ADMIN";

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = () => {
    api.get("/products")
      .then(res => setProducts(res.data))
      .finally(() => setLoading(false));
  };

  const addToCart = async (id) => {
    setAddingToCart(id);
    try {
      await api.post(`/cart/add/${id}?quantity=1`);
      setAddedToCart(id);
      setTimeout(() => setAddedToCart(null), 2000);
    } finally {
      setAddingToCart(null);
    }
  };

  const startEdit = (product) => {
    setEditingProduct(product.id);
    setEditForm({
      name: product.name,
      description: product.description || "",
      price: product.price,
      stock: product.stock
    });
  };

  const cancelEdit = () => {
    setEditingProduct(null);
    setEditForm({ name: "", description: "", price: "", stock: "" });
  };

  const saveEdit = async (id) => {
    setSaving(true);
    try {
      await api.put(`/products/${id}`, {
        name: editForm.name,
        description: editForm.description,
        price: parseFloat(editForm.price),
        stock: parseInt(editForm.stock)
      });
      fetchProducts();
      setEditingProduct(null);
    } catch (error) {
      alert("Failed to update product");
    } finally {
      setSaving(false);
    }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    setDeleting(id);
    try {
      await api.delete(`/products/${id}`);
      fetchProducts();
    } catch (error) {
      alert("Failed to delete product");
    } finally {
      setDeleting(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-600 font-medium">Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {isAdmin && (
              <Link 
                to="/admin" 
                className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
              </Link>
            )}
            <h1 className="text-2xl font-bold text-gray-800">
              {isAdmin ? "Manage Products" : "Products"}
            </h1>
            {isAdmin && (
              <span className="bg-purple-100 text-purple-700 text-xs font-semibold px-2 py-1 rounded-full">
                Admin
              </span>
            )}
          </div>
          <div className="flex items-center gap-4">
            {isAdmin ? (
              <Link 
                to="/admin/add-product" 
                className="flex items-center gap-2 bg-green-600 text-white px-5 py-2.5 rounded-xl font-medium hover:bg-green-700 active:scale-95 transition-all duration-200 shadow-lg shadow-green-600/25"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add Product
              </Link>
            ) : (
              <Link 
                to="/cart" 
                className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl font-medium hover:bg-blue-700 active:scale-95 transition-all duration-200 shadow-lg shadow-blue-600/25"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                View Cart
              </Link>
            )}
            <button 
              onClick={() => {
                localStorage.removeItem("token");
                window.location.href = "/";
              }}
              className="flex items-center gap-2 px-4 py-2.5 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all duration-200"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {products.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">No products available</h2>
            <p className="text-gray-500">Check back later for new products!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map(p => (
              <ProductCard
                key={p.id}
                product={p}
                isAdmin={isAdmin}
                onAddToCart={addToCart}
                onEdit={startEdit}
                onDelete={deleteProduct}
                addingToCart={addingToCart}
                addedToCart={addedToCart}
                deleting={deleting}
                editingProduct={editingProduct}
                editForm={editForm}
                setEditForm={setEditForm}
                onSaveEdit={saveEdit}
                onCancelEdit={cancelEdit}
                saving={saving}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
