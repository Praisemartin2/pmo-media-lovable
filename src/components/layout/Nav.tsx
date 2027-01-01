import { Link, useLocation } from "react-router-dom";
import { Wordmark } from "@/components/shared/Logo";

const links = [
  { label: "Photography", href: "/photography" },
  { label: "Services", href: "/#services" },
  { label: "How it works", href: "/#approach" },
  { label: "Work", href: "/work" },
  { label: "Contact", href: "/#contact" },
];
export function Nav() {
  const { pathname } = useLocation();
  return (
    <header style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(255,255,255,.96)", borderBottom: "1px solid #e5ddcb" }}>
      <nav aria-label="Primary" className="container-pmo" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem", minHeight: "4rem", flexWrap: "wrap", paddingTop: ".5rem", paddingBottom: ".5rem" }}>
        <Link to="/" aria-label="PMO Media — home"><Wordmark /></Link>
        <ul style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", listStyle: "none", margin: 0, padding: 0 }}>
          {links.map((l) => (
            <li key={l.href}>
              <Link to={l.href} aria-current={pathname === l.href ? "page" : undefined}
                style={{ fontSize: ".72rem", letterSpacing: ".14em", textTransform: "uppercase", color: pathname === l.href ? "#8a6d2f" : "#111", fontWeight: 600 }}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link to="/photography#check-availability" style={{ background: "#111", color: "#fff", padding: ".65rem 1.1rem", fontSize: ".7rem", letterSpacing: ".14em", textTransform: "uppercase" }}>
          Check availability
        </Link>
      </nav>
    </header>
  );
}
