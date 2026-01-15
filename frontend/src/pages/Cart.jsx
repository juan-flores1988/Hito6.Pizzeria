import { useContext } from "react";
import "./cart.css";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const { cart, addToCart, removeFromCart, total } = useContext(CartContext);

  // Si no hay nada en el carrito
  if (cart.length === 0) {
    return (
      <div className="carCompass">
        <h2>🛒 Detalles del pedido:</h2>
        <p>Tu carrito está vacío.</p>
      </div>
    );
  }

  return (
    <div className="carCompass">
      <h2>🛒 Detalles del pedido:</h2>

      {cart.map((carro) => (
        <div className="carrito-item" key={carro.id}>
          <img src={carro.img} alt={carro.name} width={50} />

          <div className="info">
            <div className="nameBtn">
              <h3>{carro.name}</h3>
            </div>

            <div className="botones">
              <p>${carro.price}</p>

              <button onClick={() => removeFromCart(carro.id)}>➖</button>

              <span className="cantidad">{carro.quantity}</span>

              <button className="sumaBlue" onClick={() => addToCart(carro)}>
                ➕
              </button>
            </div>
          </div>
        </div>
      ))}

      <hr />

      <div className="total">
        <h3>Total a pagar: 💰 ${total.toLocaleString("es-CL")}</h3>
        <button className="btn-pagar">Pagar</button>
      </div>
    </div>
  );
};

export default Cart;
