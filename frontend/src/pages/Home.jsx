import { useContext } from "react";
import CardPizza from "../components/CardPizza";
import "./home.css";

import { CartContext } from "../context/CartContext";
import { PizzasContext } from "../context/PizzasContext";

const Home = () => {
  const { addToCart } = useContext(CartContext);
  const { pizzas } = useContext(PizzasContext);

  return (
    <div className="home-cards">
      {pizzas.map((pizza) => (
        <CardPizza
          key={pizza.id}
          img={pizza.img}
          name={pizza.name}
          ingredients={pizza.ingredients}
          price={pizza.price}
          onAdd={() => addToCart(pizza)}
          // opcional para "ver más", lo hacemos abajo
          id={pizza.id}
        />
      ))}
    </div>
  );
};

export default Home;
