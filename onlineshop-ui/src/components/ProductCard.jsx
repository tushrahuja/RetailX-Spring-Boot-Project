import { useState } from "react";

// Placeholder images from Unsplash - random product/item images
const placeholderImages = [
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop", // Watch
  "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop", // Headphones
  "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=300&fit=crop", // Camera
  "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=300&fit=crop", // Sunglasses
  "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop", // Bag
  "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400&h=300&fit=crop", // Perfume
  "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=400&h=300&fit=crop", // Sneakers
  "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&h=300&fit=crop", // Smart Watch
  "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=300&fit=crop", // Headphones alt
  "https://images.unsplash.com/photo-1625772452859-1c03d5bf1137?w=400&h=300&fit=crop", // Skincare
];

// Get a consistent image for each product based on its ID
const getProductImage = (productId) => {
  const index = productId % placeholderImages.length;
  return placeholderImages[index];
};

export default function ProductCard({
  product,
  isAdmin,
  onAddToCart,
  onEdit,
  onDelete,
  addingToCart,
  addedToCart,
  deleting,
  editingProduct,
  editForm,
  setEditForm,
  onSaveEdit,
  onCancelEdit,
  saving,
}) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const p = product;

  return (
    <div
      className={`group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${
        deleting === p.id ? "opacity-50" : ""
      }`}
    >
      {/* Product Image */}
      <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden">
        {!imageError ? (
          <>
            {/* Skeleton loader */}
            {!imageLoaded && (
              <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>
              </div>
            )}
            <img
              src={getProductImage(p.id)}
              alt={p.name}
              className={`w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ${
                imageLoaded ? "opacity-100" : "opacity-0"
              }`}
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageError(true)}
            />
          </>
        ) : (
          /* Fallback icon if image fails to load */
          <div className="w-full h-full flex items-center justify-center">
            <svg
              className="w-16 h-16 text-gray-300 group-hover:scale-110 transition-transform duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
              />
            </svg>
          </div>
        )}

        {/* Stock badges */}
        {p.stock <= 5 && p.stock > 0 && (
          <span className="absolute top-3 right-3 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
            Only {p.stock} left
          </span>
        )}
        {p.stock === 0 && (
          <span className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
            Out of Stock
          </span>
        )}

        {/* Admin Delete Button */}
        {isAdmin && (
          <button
            onClick={() => onDelete(p.id)}
            disabled={deleting === p.id}
            className="absolute top-3 left-3 p-2 bg-white/90 hover:bg-red-500 text-gray-600 hover:text-white rounded-lg transition-all duration-200 opacity-0 group-hover:opacity-100 shadow-lg"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        )}

        {/* Overlay gradient for better text visibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      {/* Product Details */}
      <div className="p-5">
        {editingProduct === p.id ? (
          /* Edit Mode */
          <div className="space-y-3">
            <input
              type="text"
              value={editForm.name}
              onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              placeholder="Product name"
            />
            <textarea
              value={editForm.description}
              onChange={(e) =>
                setEditForm({ ...editForm, description: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-none"
              placeholder="Description (optional)"
              rows={2}
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                value={editForm.price}
                onChange={(e) =>
                  setEditForm({ ...editForm, price: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                placeholder="Price"
              />
              <input
                type="number"
                value={editForm.stock}
                onChange={(e) =>
                  setEditForm({ ...editForm, stock: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                placeholder="Stock"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => onSaveEdit(p.id)}
                disabled={saving}
                className="flex-1 py-2 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-1"
              >
                {saving ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Save
                  </>
                )}
              </button>
              <button
                onClick={onCancelEdit}
                className="flex-1 py-2 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 active:scale-[0.98] transition-all duration-200"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          /* View Mode */
          <>
            <h3 className="font-semibold text-gray-800 text-lg truncate group-hover:text-blue-600 transition-colors">
              {p.name}
            </h3>
            {p.description && (
              <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                {p.description}
              </p>
            )}
            <p className="text-2xl font-bold text-blue-600 mt-2">
              ₹{p.price.toLocaleString()}
            </p>
            {isAdmin && (
              <p className="text-sm text-gray-500 mt-1">Stock: {p.stock}</p>
            )}

            {isAdmin ? (
              /* Admin Edit Button */
              <button
                onClick={() => onEdit(p)}
                className="w-full mt-4 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-200 bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 active:scale-[0.98] shadow-lg shadow-blue-500/25"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                  />
                </svg>
                Edit Product
              </button>
            ) : (
              /* Customer Add to Cart Button */
              <button
                onClick={() => onAddToCart(p.id)}
                disabled={addingToCart === p.id || p.stock === 0}
                className={`w-full mt-4 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-200 ${
                  addedToCart === p.id
                    ? "bg-green-500 text-white"
                    : p.stock === 0
                    ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                    : "bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700 active:scale-[0.98] shadow-lg shadow-green-500/25"
                }`}
              >
                {addingToCart === p.id ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Adding...
                  </>
                ) : addedToCart === p.id ? (
                  <>
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Added!
                  </>
                ) : p.stock === 0 ? (
                  "Out of Stock"
                ) : (
                  <>
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                      />
                    </svg>
                    Add to Cart
                  </>
                )}
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
