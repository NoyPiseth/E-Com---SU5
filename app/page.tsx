import { products } from "@/lib/products";
import Link from "next/link";
import Image from "next/image";

export default async function HomePage() {
  return (
    <div className="catalog-page">
      <div className="catalog-header">
        <h1 className="section-title">All Products</h1>
        <p className="section-sub">Metro Gear — Phones &amp; Accessories</p>
      </div>
      <div className="products-grid">
        {products.map(p => (
          <Link key={p.id} href={`/product/${p.id}`} className="product-card">
            <div className="product-img-wrap">
              <Image
                src={p.image}
                alt={p.name}
                width={500}
                height={500}
                style={{ width: "100%", height: "auto", display: "block" }}
              />
            </div>
            <div className="product-body">
              <p className="product-cat">{p.brand} · {p.category}</p>
              <p className="product-name">{p.name}</p>
              <div className="product-footer">
                <span className="price">${p.price.toFixed(2)}</span>
                <span className="add-to-cart-btn">View Details</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
