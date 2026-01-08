import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

export default function Cart() {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updatingItem, setUpdatingItem] = useState(null);

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = () => {
    setLoading(true);
    api.get("/cart")
      .then(res => setCart(res.data))
      .finally(() => setLoading(false));
  };

  const updateQuantity = async (productId, newQuantity) => {
    if (newQuantity < 1) return;
    setUpdatingItem(productId);
    try {
      await api.put(`/cart/update/${productId}?quantity=${newQuantity}`);
      fetchCart();
    } finally {
      setUpdatingItem(null);
    }
  };

  const removeItem = async (productId) => {
    setUpdatingItem(productId);
    try {
      await api.delete(`/cart/remove/${productId}`);
      fetchCart();
    } finally {
      setUpdatingItem(null);
    }
  };

  const calculateTotal = () => {
    return cart?.items?.reduce((total, item) => total + (item.product.price * item.quantity), 0) || 0;
  };

  const getDiscount = () => {
    const subtotal = calculateTotal();
    return subtotal >= 1000 ? Math.round(subtotal * 0.10) : 0;
  };

  const getDeliveryCharge = () => {
    return calculateTotal() >= 500 ? 0 : 40;
  };

  const getDiscountedTotal = () => {
    return calculateTotal() - getDiscount();
  };

  const getFinalTotal = () => {
    const discountedTotal = getDiscountedTotal();
    const tax = Math.round(discountedTotal * 0.18);
    const delivery = getDeliveryCharge();
    return Math.round(discountedTotal + tax + delivery);
  };

  const getTotalSavings = () => {
    let savings = 0;
    if (calculateTotal() >= 500) savings += 40; // Free delivery
    if (calculateTotal() >= 1000) savings += getDiscount(); // Discount
    return savings;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-600 font-medium">Loading your cart...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link 
            to="/products" 
            className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors duration-200"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span className="font-medium">Continue Shopping</span>
          </Link>
          <h1 className="text-2xl font-bold text-gray-800">Shopping Cart</h1>
          <div className="w-32"></div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {!cart?.items?.length ? (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h2>
            <p className="text-gray-500 mb-6">Looks like you haven't added any items yet.</p>
            <Link 
              to="/products" 
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 active:scale-95 transition-all duration-200 shadow-lg shadow-blue-600/25"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="px-6 py-4 border-b bg-gray-50">
                  <h2 className="font-semibold text-gray-800">Cart Items ({cart.items.length})</h2>
                </div>
                <div className="divide-y">
                  {cart.items.map(item => (
                    <div 
                      key={item.id} 
                      className={`p-6 flex gap-6 transition-opacity duration-200 ${updatingItem === item.product.id ? 'opacity-50' : ''}`}
                    >
                      {/* Product Image Placeholder */}
                      <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center flex-shrink-0">
                        <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                        </svg>
                      </div>

                      {/* Product Details */}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-800 text-lg truncate">{item.product.name}</h3>
                        <p className="text-blue-600 font-bold text-xl mt-1">₹{item.product.price.toLocaleString()}</p>
                        
                        {/* Quantity Controls */}
                        <div className="flex items-center gap-3 mt-4">
                          <span className="text-sm text-gray-500">Qty:</span>
                          <div className="flex items-center border rounded-lg overflow-hidden">
                            <button 
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              disabled={updatingItem === item.product.id || item.quantity <= 1}
                              className="w-10 h-10 flex items-center justify-center bg-gray-50 hover:bg-gray-100 active:bg-gray-200 transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                              </svg>
                            </button>
                            <span className="w-12 text-center font-semibold">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              disabled={updatingItem === item.product.id}
                              className="w-10 h-10 flex items-center justify-center bg-gray-50 hover:bg-gray-100 active:bg-gray-200 transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Item Total & Remove */}
                      <div className="flex flex-col items-end justify-between">
                        <button 
                          onClick={() => removeItem(item.product.id)}
                          disabled={updatingItem === item.product.id}
                          className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200 disabled:opacity-50"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                        <p className="text-gray-600 font-medium">
                          ₹{(item.product.price * item.quantity).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-6">
                <h2 className="font-bold text-xl text-gray-800 mb-4">Order Summary</h2>
                
                {/* Product Breakdown */}
                <div className="space-y-3 mb-4 max-h-48 overflow-y-auto">
                  {cart.items.map(item => (
                    <div key={item.id} className="flex justify-between items-start text-sm">
                      <div className="flex-1 min-w-0 pr-2">
                        <p className="text-gray-700 truncate">{item.product.name}</p>
                        <p className="text-gray-400 text-xs">Qty: {item.quantity} × ₹{item.product.price.toLocaleString()}</p>
                      </div>
                      <span className="text-gray-600 font-medium whitespace-nowrap">
                        ₹{(item.product.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="h-px bg-gray-200 mb-4"></div>

                {/* Price Breakdown */}
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal ({cart.items.length} items)</span>
                    <span>₹{calculateTotal().toLocaleString()}</span>
                  </div>
                  
                  {/* Discount */}
                  {calculateTotal() >= 1000 && (
                    <div className="flex justify-between text-green-600">
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                        </svg>
                        Discount (10%)
                      </span>
                      <span>-₹{Math.round(calculateTotal() * 0.10).toLocaleString()}</span>
                    </div>
                  )}
                  
                  {/* Delivery Charges */}
                  <div className="flex justify-between text-gray-600">
                    <span>Delivery Charges</span>
                    {calculateTotal() >= 500 ? (
                      <div className="text-right">
                        <span className="text-green-600 font-medium">FREE</span>
                        <p className="text-xs text-gray-400 line-through">₹40</p>
                      </div>
                    ) : (
                      <span>₹40</span>
                    )}
                  </div>
                  
                  {/* Tax */}
                  <div className="flex justify-between text-gray-600">
                    <span>Tax (GST 18%)</span>
                    <span>₹{Math.round(getDiscountedTotal() * 0.18).toLocaleString()}</span>
                  </div>
                </div>

                <div className="h-px bg-gray-200 mb-4"></div>

                {/* Total */}
                <div className="flex justify-between text-xl font-bold text-gray-800 mb-2">
                  <span>Total</span>
                  <span>₹{getFinalTotal().toLocaleString()}</span>
                </div>
                
                {/* Savings Badge */}
                {(calculateTotal() >= 500 || calculateTotal() >= 1000) && (
                  <div className="bg-green-50 border border-green-200 rounded-lg px-3 py-2 mb-4">
                    <p className="text-green-700 text-sm font-medium flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      You're saving ₹{getTotalSavings().toLocaleString()} on this order!
                    </p>
                  </div>
                )}

                <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 active:scale-[0.98] transition-all duration-200 shadow-lg shadow-blue-600/25 mb-4">
                  Proceed to Checkout
                </button>

                <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  Secure checkout
                </div>

                {/* Free Delivery Hint */}
                {calculateTotal() < 500 && (
                  <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg px-3 py-2">
                    <p className="text-blue-700 text-sm">
                      Add ₹{(500 - calculateTotal()).toLocaleString()} more for <span className="font-semibold">FREE delivery!</span>
                    </p>
                  </div>
                )}
                
                {/* Discount Hint */}
                {calculateTotal() < 1000 && calculateTotal() >= 500 && (
                  <div className="mt-4 bg-orange-50 border border-orange-200 rounded-lg px-3 py-2">
                    <p className="text-orange-700 text-sm">
                      Add ₹{(1000 - calculateTotal()).toLocaleString()} more for <span className="font-semibold">10% discount!</span>
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
