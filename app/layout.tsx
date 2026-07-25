import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Metro Gear – Premium Athletic Wear",
  description: "Performance sportswear built for champions. Shop jerseys, hoodies, shorts and more.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Navbar />
          <main>{children}</main>
          <footer className="footer">
            <div className="footer-inner">
              <div className="footer-brand">
                <img src="/Metro Gear.png" alt="Metro Gear" className="footer-logo" />
                <p>Premium athletic wear for every level of play.</p>
              </div>
              <div className="footer-links">
                <h4>Shop</h4>
                <a href="/catalog">All Products</a>
                <a href="/catalog?cat=Jerseys">Jerseys</a>
                <a href="/catalog?cat=Hoodies">Hoodies</a>
                <a href="/catalog?cat=Shorts">Shorts</a>
              </div>
              <div className="footer-links">
                <h4>Support</h4>
                <a href="#">Size Guide</a>
                <a href="#">Shipping Info</a>
                <a href="#">Returns</a>
                <a href="#">Contact Us</a>
              </div>
              <div className="footer-links">
                <h4>Company</h4>
                <a href="#">About Metro Gear</a>
                <a href="#">Careers</a>
                <a href="#">Privacy Policy</a>
                <a href="#">Terms of Service</a>
              </div>
            </div>
            <div className="footer-bottom">
              <p>© 2026 Metro Gear. All rights reserved.</p>
            </div>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
