import "./navbar.css";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Navbar = () => {
  const { total } = useContext(CartContext);

  return (
    <div className="navbar">
      <p>¡Pizzeria Mamma Mia!</p>

      <div className="nav-button">
        <Link to="/">🍕Home</Link>
        <Link to="/register">🔐Register</Link>
        <Link to="/login">🔐Login</Link>
        <Link to="/profile">🔐Profile</Link>
      </div>

      <Link to="/cart">
        <button className="total-btn">
          🛒 Total: ${total.toLocaleString("es-CL")}
        </button>
      </Link>
    </div>
  );
};

export default Navbar;
