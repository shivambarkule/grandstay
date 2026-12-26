import { useState } from "react";
import { ArrowUpRight, LogOut, Menu, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

const links = [
  { label: "Home", to: "/" },
  { label: "Our story", to: "/about" },
  { label: "Find a stay", to: "/booking" },
  { label: "My bookings", to: "/bookings" },
  { label: "Contact", to: "/contacts" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, signOut } = useAuth();

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <Link className="wordmark" to="/" aria-label="Grandstay home" onClick={closeMenu}>
        grandstay<span className="wordmark-dot">.</span>
      </Link>
      <nav className={`main-nav ${menuOpen ? "main-nav-open" : ""}`} aria-label="Main navigation">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === "/"}
            className={({ isActive }) => (isActive ? "nav-link-active" : "")}
            onClick={closeMenu}
          >
            {link.label}
          </NavLink>
        ))}
        <Link className="nav-contact-mobile" to="/contacts" onClick={closeMenu}>
          Get in touch <ArrowUpRight size={15} />
        </Link>
      </nav>
      <div className="header-actions">
        {user ? (
          <>
            <span className="header-user">{user.name.split(" ")[0]}</span>
            <button className="header-sign-out" type="button" onClick={signOut}><LogOut size={15} /> Sign out</button>
          </>
        ) : (
          <Link className="header-sign-in" to="/login">Sign in <ArrowUpRight size={15} /></Link>
        )}
        <Link className="header-cta" to="/contacts">Get in touch <ArrowUpRight size={15} /></Link>
      </div>
      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={21} /> : <Menu size={21} />}
      </button>
    </header>
  );
}
