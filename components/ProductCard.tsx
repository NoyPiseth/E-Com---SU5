import Link from "next/link";
import Image from "next/image";
import { Product } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/product/${product.id}`} className="product-card">
      <div className="product-img-wrap">
        <Image
          src={product.image}
          alt={product.name}
          width={500}
          height={500}
          style={{ width: "100%", height: "auto", display: "block" }}
        />
      </div>
      <div className="product-body">
        <p className="product-cat">{product.brand} · {product.category}</p>
        <p className="product-name">{product.name}</p>
        <div className="product-footer">
          <span className="price">${product.price.toFixed(2)}</span>
          <span className="add-to-cart-btn">View Details</span>
        </div>
      </div>
    </Link>
  );
}
