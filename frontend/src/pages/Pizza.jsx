import { useContext } from "react";
import { useParams } from "react-router-dom";
import "./pizza.css";
import { PizzasContext } from "../context/PizzasContext";
import { CartContext } from "../context/CartContext";

const Pizza = () => {
  const { id } = useParams(); // ej: P001
  const { getPizzaById } = useContext(PizzasContext);
  const { addToCart } = useContext(CartContext);

  const pizza = getPizzaById(id);

  if (!pizza) return <p>No se encontró la pizza.</p>;

  return (
    <main>
      <img src={pizza.img} alt={pizza.name} width="400" />

      <h2>{pizza.name}</h2>
      <p>${pizza.price.toLocaleString("es-CL")}</p>

      <h4>Ingredientes:</h4>
      <ul>
        {pizza.ingredients.map((ingrediente) => (
          <li key={ingrediente}>🍕 {ingrediente}</li>
        ))}
      </ul>

      <p>{pizza.desc}</p>

      <button onClick={() => addToCart(pizza)}>Añadir al carrito</button>
    </main>
  );
};

export default Pizza;
