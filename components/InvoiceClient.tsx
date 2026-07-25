"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface OrderData {
  orderId: string;
  date: string;
  items: Array<{
    product: { id: number; name: string; image: string; price: number; brand: string };
    quantity: number;
  }>;
  shipping: number;
  tax: number;
  total: number;
  customer: {
    firstName: string; lastName: string; email: string; phone: string;
    address: string; city: string; state: string; zip: string; country: string;
  };
}

export default function InvoiceClient() {
  const [order, setOrder] = useState<OrderData | null>(null);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    const data = localStorage.getItem("metro-order");
    if (data) setOrder(JSON.parse(data));
  }, []);

  const generateHTMLFile = () => {
    if (!order) return;
    setDownloading(true);

    const subtotal = order.items.reduce((s, i) => s + i.product.price * i.quantity, 0);

    const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Invoice ${order.orderId} - Metro Gear</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: system-ui, -apple-system, sans-serif; background: #f5f5f5; padding: 20px; }
    .invoice-container { max-width: 900px; margin: 0 auto; background: white; padding: 48px; border: 1px solid #e5e5e5; }
    
    .invoice-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 40px; padding-bottom: 24px; border-bottom: 3px solid #0a0a0a; }
    .invoice-logo { display: flex; align-items: center; gap: 12px; }
    .invoice-logo h2 { font-size: 22px; font-weight: 900; letter-spacing: -0.5px; }
    .invoice-logo em { color: #e31837; font-style: normal; }
    .invoice-logo p { font-size: 12px; color: #6b7280; margin-top: 4px; }
    
    .invoice-meta { text-align: right; }
    .invoice-meta h1 { font-size: 32px; font-weight: 900; color: #e5e5e5; letter-spacing: -1px; }
    .invoice-meta p { font-size: 13px; color: #6b7280; margin-top: 4px; }
    
    .invoice-info { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 24px; margin-bottom: 36px; }
    .info-block h4 { font-size: 11px; text-transform: uppercase; letter-spacing: 1.5px; color: #9ca3af; margin-bottom: 8px; font-weight: 700; }
    .info-block p { font-size: 14px; line-height: 1.7; }
    .info-block strong { font-weight: 700; }
    
    table { width: 100%; border-collapse: collapse; margin-bottom: 24px; }
    th { text-align: left; padding: 10px 12px; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #6b7280; border-bottom: 2px solid #e5e5e5; font-weight: 700; }
    td { padding: 14px 12px; border-bottom: 1px solid #e5e5e5; font-size: 14px; }
    tr:last-child td { border-bottom: none; }
    th:last-child, td:last-child { text-align: right; }
    
    .invoice-totals { margin-left: auto; width: 260px; }
    .total-row { display: flex; justify-content: space-between; padding: 8px 0; font-size: 14px; border-bottom: 1px solid #e5e5e5; }
    .total-row.grand { font-size: 18px; font-weight: 800; border-bottom: none; border-top: 2px solid #0a0a0a; padding-top: 12px; margin-top: 4px; }
    
    .invoice-footer { text-align: center; margin-top: 48px; padding-top: 24px; border-top: 1px solid #e5e5e5; font-size: 13px; color: #6b7280; }
    .invoice-footer p { margin-top: 6px; }
    .footer-note { margin-top: 12px; font-size: 11px; }
    
    @media print {
      body { background: white; padding: 0; }
      .invoice-container { border: none; padding: 0; }
    }
  </style>
</head>
<body>
  <div class="invoice-container">
    <div class="invoice-header">
      <div class="invoice-logo">
        <div>
          <h2>Metro<em>Gear</em></h2>
          <p>Phones &amp; Accessories</p>
        </div>
      </div>
      <div class="invoice-meta">
        <h1>INVOICE</h1>
        <p>Order #${order.orderId}</p>
        <p>Date: ${order.date}</p>
      </div>
    </div>

    <div class="invoice-info">
      <div class="info-block">
        <h4>Bill To</h4>
        <p>
          <strong>${order.customer.firstName} ${order.customer.lastName}</strong><br>
          ${order.customer.email}<br>
          ${order.customer.phone}
        </p>
      </div>
      <div class="info-block">
        <h4>Ship To</h4>
        <p>
          ${order.customer.address}<br>
          ${order.customer.city}, ${order.customer.state} ${order.customer.zip}<br>
          ${order.customer.country}
        </p>
      </div>
      <div class="info-block">
        <h4>Payment</h4>
        <p>
          Credit Card<br>
          Status: <span style="color: #16a34a; font-weight: 700;">✓ Paid</span><br>
          Date: ${order.date}
        </p>
      </div>
    </div>

    <table>
      <thead>
        <tr>
          <th>Product</th>
          <th>Brand</th>
          <th>Qty</th>
          <th>Unit Price</th>
          <th>Total</th>
        </tr>
      </thead>
      <tbody>
        ${order.items.map((item, i) => `
        <tr>
          <td><strong>${item.product.name}</strong></td>
          <td>${item.product.brand}</td>
          <td>${item.quantity}</td>
          <td>$${item.product.price.toFixed(2)}</td>
          <td><strong>$${(item.product.price * item.quantity).toFixed(2)}</strong></td>
        </tr>
        `).join('')}
      </tbody>
    </table>

    <div class="invoice-totals">
      <div class="total-row"><span>Subtotal</span><span>$${subtotal.toFixed(2)}</span></div>
      <div class="total-row">
        <span>Shipping</span>
        <span>${order.shipping === 0 ? 'Free' : '$' + order.shipping.toFixed(2)}</span>
      </div>
      <div class="total-row"><span>Tax (10%)</span><span>$${order.tax.toFixed(2)}</span></div>
      <div class="total-row grand"><span>Total Paid</span><span>$${order.total.toFixed(2)}</span></div>
    </div>

    <div class="invoice-footer">
      <p>Thank you for shopping with Metro Gear! 🏆</p>
      <p>Questions? Contact us at support@metrogear.com</p>
      <p class="footer-note">Returns accepted within 30 days with original receipt.</p>
    </div>
  </div>
</body>
</html>
    `;

    // Create a blob and download as .html file
    const blob = new Blob([htmlContent], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `invoice-${order.orderId}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    setDownloading(false);
  };

  if (!order) {
    return (
      <div style={{ textAlign: "center", padding: "80px 24px" }}>
        <p style={{ fontSize: 18, color: "var(--grey-600)", marginBottom: 24 }}>No order found.</p>
        <Link href="/" className="btn-primary">Back to Shop</Link>
      </div>
    );
  }

  const subtotal = order.items.reduce((s, i) => s + i.product.price * i.quantity, 0);

  return (
    <div style={{ padding: "32px 24px", maxWidth: 900, margin: "0 auto" }}>
      <div style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap" }}>
        <button 
          className="print-btn" 
          onClick={() => window.print()}
          style={{ cursor: "pointer" }}
        >
          🖨️ Print / Save as PDF
        </button>
        <button 
          className="print-btn" 
          onClick={generateHTMLFile}
          disabled={downloading}
          style={{ cursor: downloading ? "not-allowed" : "pointer", opacity: downloading ? 0.5 : 1 }}
        >
          💾 {downloading ? "Generating..." : "Download Invoice (.html)"}
        </button>
        <Link href="/" style={{ padding: "12px 24px", borderRadius: 6, fontSize: 14, fontWeight: 600, color: "var(--black)", border: "2px solid var(--grey-200)", textDecoration: "none", display: "inline-block" }}>
          ← Back to Shop
        </Link>
      </div>

      <div className="invoice-page">
        <div className="invoice-header">
          <div className="invoice-logo">
            <Image src="/Metro Gear.png" alt="Metro Gear" width={50} height={50} style={{ objectFit: "contain" }} />
            <div>
              <div className="invoice-logo-text">Metro<em>Gear</em></div>
              <div style={{ fontSize: 12, color: "var(--grey-600)" }}>Phones &amp; Accessories</div>
            </div>
          </div>
          <div className="invoice-meta">
            <h2>INVOICE</h2>
            <p>Order #{order.orderId}</p>
            <p>Date: {order.date}</p>
          </div>
        </div>

        <div className="invoice-info">
          <div className="invoice-info-block">
            <h4>Bill To</h4>
            <p>
              <strong>{order.customer.firstName} {order.customer.lastName}</strong><br />
              {order.customer.email}<br />
              {order.customer.phone}
            </p>
          </div>
          <div className="invoice-info-block">
            <h4>Ship To</h4>
            <p>
              {order.customer.address}<br />
              {order.customer.city}, {order.customer.state} {order.customer.zip}<br />
              {order.customer.country}
            </p>
          </div>
          <div className="invoice-info-block">
            <h4>Payment</h4>
            <p>
              Credit Card<br />
              Status: <span style={{ color: "#16a34a", fontWeight: 700 }}>✓ Paid</span><br />
              Date: {order.date}
            </p>
          </div>
        </div>

        <table className="invoice-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Brand</th>
              <th>Qty</th>
              <th>Unit Price</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map((item, i) => (
              <tr key={i}>
                <td><strong>{item.product.name}</strong></td>
                <td>{item.product.brand}</td>
                <td>{item.quantity}</td>
                <td>${item.product.price.toFixed(2)}</td>
                <td><strong>${(item.product.price * item.quantity).toFixed(2)}</strong></td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="invoice-totals">
          <div className="invoice-total-row"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
          <div className="invoice-total-row">
            <span>Shipping</span>
            <span>{order.shipping === 0 ? "Free" : `$${order.shipping.toFixed(2)}`}</span>
          </div>
          <div className="invoice-total-row"><span>Tax (10%)</span><span>${order.tax.toFixed(2)}</span></div>
          <div className="invoice-total-row grand"><span>Total Paid</span><span>${order.total.toFixed(2)}</span></div>
        </div>

        <div className="invoice-footer-note">
          <p>Thank you for shopping with Metro Gear! 🏆</p>
          <p style={{ marginTop: 6 }}>Questions? Contact us at support@metrogear.com</p>
          <p style={{ marginTop: 12, fontSize: 11 }}>Returns accepted within 30 days with original receipt.</p>
        </div>
      </div>
    </div>
  );
}
