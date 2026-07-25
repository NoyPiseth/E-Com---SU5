import { products, getProductById } from "@/lib/products";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import ProductDetailClient from "@/components/ProductDetailClient";

export async function generateStaticParams() {
  return products.map(p => ({ id: String(p.id) }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProductById(Number(id));
  if (!product) return { title: "Product Not Found" };
  return { title: `${product.name} – Metro Gear` };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProductById(Number(id));
  if (!product) notFound();

  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="detail-page">
      <Link href="/" className="back-link">← Back to Shop</Link>

      <ProductDetailClient product={product} />

      {/* Related */}
      {related.length > 0 && (
        <div style={{ marginTop: 64 }}>
          <h2 className="section-title" style={{ marginBottom: 24 }}>More {product.category}</h2>
          <div className="products-grid">
            {related.map(p => (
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
                    <span className="add-to-cart-btn">View</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
