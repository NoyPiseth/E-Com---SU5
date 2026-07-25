"use client";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

export default function CheckoutClient() {
  const { items, totalPrice, clearCart } = useCart();
  const router = useRouter();
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    address: "", city: "", state: "", zip: "", country: "Cambodia",
    cardNumber: "", cardExpiry: "", cardCVC: "", cardName: "",
  });
  const [placing, setPlacing] = useState(false);

  const shipping = totalPrice >= 50 ? 0 : 4;
  const tax = totalPrice * 0.1;
  const total = totalPrice + shipping + tax;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPlacing(true);
    const orderData = {
      orderId: `MG-${Date.now().toString().slice(-6)}`,
      date: new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }),
      items,
      shipping,
      tax,
      total,
      customer: form,
    };
    localStorage.setItem("metro-order", JSON.stringify(orderData));
    clearCart();
    router.push("/invoice");
  };

  if (items.length === 0) {
    return (
      <div className="checkout-page" style={{ textAlign: "center", padding: "80px 24px" }}>
        <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 12 }}>No items to checkout</h2>
        <Link href="/" className="btn-primary">Shop Now</Link>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <h1 className="section-title" style={{ marginBottom: 36 }}>Checkout</h1>
      <form onSubmit={handleSubmit}>
        <div className="checkout-grid">
          <div className="form-section">
            <h3>Contact Information</h3>
            <div className="form-row">
              <div className="form-group">
                <label>First Name</label>
                <input name="firstName" value={form.firstName} onChange={handleChange} required placeholder="John" />
              </div>
              <div className="form-group">
                <label>Last Name</label>
                <input name="lastName" value={form.lastName} onChange={handleChange} required placeholder="Doe" />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Email</label>
                <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="john@email.com" />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input name="phone" value={form.phone} onChange={handleChange} placeholder="+855 12 345 678" />
              </div>
            </div>

            <h3 style={{ marginTop: 32 }}>Shipping Address</h3>
            <div className="form-group">
              <label>Street Address</label>
              <input name="address" value={form.address} onChange={handleChange} required placeholder="123 Main Street" />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>City</label>
                <input name="city" value={form.city} onChange={handleChange} required placeholder="Phnom Penh" />
              </div>
              <div className="form-group">
                <label>State / Province</label>
                <input name="state" value={form.state} onChange={handleChange} placeholder="Phnom Penh" />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>ZIP / Postal Code</label>
                <input name="zip" value={form.zip} onChange={handleChange} placeholder="12000" />
              </div>
              <div className="form-group">
                <label>Country</label>
                <select name="country" value={form.country} onChange={handleChange}>
                  <option>Cambodia</option>
                  <option>Thailand</option>
                  <option>Vietnam</option>
                  <option>Singapore</option>
                  <option>United States</option>
                  <option>Other</option>
                </select>
              </div>
            </div>

            <h3 style={{ marginTop: 32 }}>Payment Details</h3>
            <div className="form-group">
              <label>Cardholder Name</label>
              <input name="cardName" value={form.cardName} onChange={handleChange} required placeholder="John Doe" />
            </div>
            <div className="form-group">
              <label>Card Number</label>
              <input name="cardNumber" value={form.cardNumber} onChange={handleChange} required placeholder="1234 5678 9012 3456" maxLength={19} />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Expiry Date</label>
                <input name="cardExpiry" value={form.cardExpiry} onChange={handleChange} required placeholder="MM/YY" maxLength={5} />
              </div>
              <div className="form-group">
                <label>CVC</label>
                <input name="cardCVC" value={form.cardCVC} onChange={handleChange} required placeholder="123" maxLength={4} />
              </div>
            </div>

            <button type="submit" className="place-order-btn" disabled={placing}>
              {placing ? "Placing Order..." : `Place Order — $${total.toFixed(2)}`}
            </button>
          </div>

          <div className="checkout-summary">
            <h3>Order Summary</h3>
            <div className="checkout-items">
              {items.map(item => (
                <div key={item.product.id} className="checkout-item">
                  <div className="checkout-item-img">
                    <Image src={item.product.image} alt={item.product.name} width={56} height={56} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                  </div>
                  <div>
                    <p className="checkout-item-name">{item.product.name}</p>
                    <p className="checkout-item-meta">Qty: {item.quantity}</p>
                  </div>
                  <p className="checkout-item-price">${(item.product.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>
            <div className="summary-row"><span>Subtotal</span><span>${totalPrice.toFixed(2)}</span></div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>{shipping === 0 ? <span style={{ color: "#16a34a" }}>Free</span> : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div className="summary-row"><span>Tax (10%)</span><span>${tax.toFixed(2)}</span></div>
            <div className="summary-row total"><span>Total</span><span>${total.toFixed(2)}</span></div>
          </div>
        </div>
      </form>
    </div>
  );
}
