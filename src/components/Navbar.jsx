
import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <NavLink to="/" className="logo">
        VOLTIX<span>⚡</span>
      </NavLink>

      <div className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/laptops">Laptops</NavLink>
        <NavLink to="/services">Services</NavLink>
      </div>

      <NavLink to="/cart" className="cart-button">
  🛒 <span>{cartCount}</span>
</NavLink>
    </nav>
  );
}

export default Navbar;
