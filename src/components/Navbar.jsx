import { NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import "../styles/navbar.css";

function Navbar() {
  const { itemCount } = useCart();

  return (
    <header className="navbar">
      <nav className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/sport">Sport</NavLink>
        <NavLink to="/outdoor">Outdoor</NavLink>
        <a href="https://es.react.dev/" target="_blank" rel="noopener noreferrer"> Acerca de </a>
      </nav>
    </header>
  );
}

export default Navbar;
