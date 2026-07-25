import { products, categories } from "@/lib/products";
import Link from "next/link";
import Image from "next/image";
import CatalogFilters from "@/components/CatalogFilters";

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string; sort?: string }>;
}) {
  const params = await searchParams;
  const { cat, sort } = params;

  let filtered = [...products];
  if (cat && cat !== "All") filtered = filtered.filter(p => p.category === cat);
  if (sort === "price-asc") filtered.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") filtered.sort((a, b) => b.price - a.price);
  if (sort === "rating") filtered.sort((a, b) => b.rating - a.rating);

  return (
    <div className="catalog-page">
      <div className="catalog-header">
        <h1 className="section-title">{cat && cat !== "All" ? cat : "All Products"}</h1>
        <p className="section-sub">Metro Gear — Phones &amp; Accessories</p>
      </div>

      <CatalogFilters categories={categories} activeCategory={cat} activeSort={sort} />

      <p className="catalog-meta">{filtered.length} product{filtered.length !== 1 ? "s" : ""}</p>

      <div className="products-grid">
        {filtered.map(p => (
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
