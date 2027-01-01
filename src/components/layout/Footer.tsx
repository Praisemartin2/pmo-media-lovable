import { Link } from "react-router-dom";
import { Wordmark } from "@/components/shared/Logo";

export function Footer() {
  return (
    <footer style={{ borderTop: "1px solid #e5ddcb", background: "#fff", color: "#111" }}>
      <div className="container-pmo" style={{ paddingTop: "3rem", paddingBottom: "3rem", display: "grid", gap: "2rem" }}>
        <div>
          <Wordmark />
          <p style={{ color: "#555", marginTop: "1rem", maxWidth: "34rem", lineHeight: 1.7 }}>
            Real estate photography, 360 tours, Zillow setup, and marketing — within 25 miles of Landover, MD.
          </p>
          <p style={{ marginTop: ".75rem" }}>
            <a href="mailto:praise@pmo-media.com" style={{ textDecoration: "underline" }}>praise@pmo-media.com</a>
            {" · "}<a href="tel:+12027094554" style={{ textDecoration: "underline" }}>(202) 709-4554</a>
          </p>
        </div>
        <nav aria-label="Footer" style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap", fontSize: ".78rem", letterSpacing: ".12em", textTransform: "uppercase" }}>
          <Link to="/photography">Photography</Link>
          <Link to="/photography#check-availability">Check availability</Link>
          <Link to="/work">Work</Link>
          <Link to="/brief">Brief</Link>
          <Link to="/privacy">Privacy</Link>
        </nav>
        <p style={{ color: "#777", fontSize: ".8rem" }}>© 2027 PMO Media LLC. Stock photos on this site are labeled and are not client work.</p>
      </div>
    </footer>
  );
}
