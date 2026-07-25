"use client";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { totalItems } = useCart();
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link href="/" className="navbar-logo">
          <Image src="/Metro Gear.png" alt="Metro Gear" width={40} height={40} style={{ objectFit: "contain" }} />
          <span>Metro<em>Gear</em></span>
        </Link>
        <ul className="navbar-nav">
          <li><Link href="/">Shop All</Link></li>
        </ul>
        <div className="navbar-actions">
          <Link href="/cart" className="cart-btn">
            🛒 Cart
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </Link>
        </div>
      </div>
    </nav>
  );
}
