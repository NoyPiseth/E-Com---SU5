"use client";
import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { Product } from "@/lib/products";

function Stars({ rating }: { rating: number }) {
  return (
    <span className="stars">
      {"★".repeat(Math.round(rating))}{"☆".repeat(5 - Math.round(rating))}
    </span>
  );
}

export default function ProductDetailClient({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const router = useRouter();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product, "One Size", "Default", qty);
    setAdded(true);
    // Briefly confirm, then take the user straight to the Cart page
    setTimeout(() => {
      router.push("/cart");
    }, 500);
  };

  return (
    <div className="detail-grid">
      {/* Full image — no cropping */}
      <div className="detail-img-box">
        <Image
          src={product.image}
          alt={product.name}
          width={600}
          height={600}
          style={{ width: "100%", height: "auto", display: "block", borderRadius: 12 }}
          priority
        />
      </div>

      {/* Info */}
      <div>
        <p className="detail-cat">{product.brand} · {product.category}</p>
        <h1 className="detail-name">{product.name}</h1>

        <div className="detail-rating">
          <Stars rating={product.rating} />
          <span style={{ fontSize: 15, fontWeight: 700 }}>{product.rating}</span>
          <span style={{ fontSize: 14, color: "var(--grey-600)" }}>({product.reviews} reviews)</span>
        </div>

        <div className="detail-price">
          <span className="price">${product.price.toFixed(2)}</span>
        </div>

        <div style={{ marginBottom: 24 }}>
          <p className="option-label" style={{ marginBottom: 12 }}>Specifications</p>
          <ul className="specs-list">
            {product.specs.map((s, i) => (
              <li key={i} className="spec-item">
                <span className="spec-dot">●</span> {s}
              </li>
            ))}
          </ul>
        </div>

        <p className="stock-info">✓ {product.stock} in stock — Ready to ship</p>

        {/* Quantity */}
        <div className="qty-row">
          <span className="option-label" style={{ marginBottom: 0 }}>Quantity:</span>
          <button className="qty-btn" onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
          <span className="qty-display">{qty}</span>
          <button className="qty-btn" onClick={() => setQty(q => Math.min(product.stock, q + 1))}>+</button>
        </div>

        {/* Add to Cart */}
        <button
          className={`detail-atc ${added ? "atc-success" : ""}`}
          onClick={handleAdd}
          disabled={added}
        >
          {added ? "✓ Added! Taking you to Cart..." : `Add to Cart — $${(product.price * qty).toFixed(2)}`}
        </button>
      </div>
    </div>
  );
}
