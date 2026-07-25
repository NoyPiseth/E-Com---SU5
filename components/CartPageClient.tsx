"use client";
import { useCart } from "@/context/CartContext";
import Link from "next/link";
import Image from "next/image";

export default function CartPageClient() {
  const { items, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <h1 className="section-title" style={{ marginBottom: 32 }}>Your Cart</h1>
        <div className="cart-empty">
          <div style={{ fontSize: 64, marginBottom: 16 }}>🛒</div>
          <h2>Your cart is empty</h2>
          <p>Add some products to get started.</p>
          <Link href="/" className="btn-primary" style={{ marginTop: 20, display: "inline-block" }}>Browse Products</Link>
        </div>
      </div>
    );
  }

  const shipping = totalPrice >= 50 ? 0 : 4;
  const tax = totalPrice * 0.1;

  return (
    <div className="cart-page">
      <h1 className="section-title" style={{ marginBottom: 32 }}>
        Your Cart ({totalItems} item{totalItems !== 1 ? "s" : ""})
      </h1>

      <div className="cart-grid">
        <div className="cart-items">
          {items.map(item => (
            <div key={item.product.id} className="cart-item">
              <div className="cart-item-img">
                <Image
                  src={item.product.image}
                  alt={item.product.name}
                  width={80}
                  height={80}
                  style={{ width: "100%", height: "100%", objectFit: "contain" }}
                />
              </div>
              <div className="cart-item-info">
                <p className="cart-item-name">{item.product.name}</p>
                <p className="cart-item-meta">{item.product.brand}</p>
                <div className="cart-item-qty">
                  <button className="qty-btn" onClick={() => updateQuantity(item.product.id, item.quantity - 1)}>−</button>
                  <span className="qty-display">{item.quantity}</span>
                  <button className="qty-btn" onClick={() => updateQuantity(item.product.id, item.quantity + 1)}>+</button>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
                <p className="cart-item-price">${(item.product.price * item.quantity).toFixed(2)}</p>
                <button className="remove-btn" onClick={() => removeFromCart(item.product.id)}>✕</button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-row"><span>Subtotal ({totalItems} items)</span><span>${totalPrice.toFixed(2)}</span></div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{shipping === 0 ? <span style={{ color: "#16a34a" }}>Free</span> : `$${shipping.toFixed(2)}`}</span>
          </div>
          <div className="summary-row"><span>Tax (10%)</span><span>${tax.toFixed(2)}</span></div>
          <div className="summary-row total">
            <span>Total</span>
            <span>${(totalPrice + shipping + tax).toFixed(2)}</span>
          </div>
          <Link href="/checkout" className="checkout-btn">Proceed to Checkout →</Link>
          <Link href="/" style={{ display: "block", textAlign: "center", marginTop: 16, fontSize: 14, color: "var(--grey-600)" }}>
            ← Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
