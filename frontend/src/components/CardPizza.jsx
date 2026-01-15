import "./CardPizza.css";
import { Link } from "react-router-dom";

const CardPizza = ({ id, name, price, img, ingredients, onAdd }) => {
  return (
    <div className="productos">
      <h4>{name}</h4>
      <img src={img} alt={name} />

      <div className="ingredientes">
        <h5>Ingredientes:</h5>
        <ul>
          {ingredients.map((ing) => (
            <li key={ing}>🍕 {ing}</li>
          ))}
        </ul>
      </div>

      <div className="precio">
        <h2>${price.toLocaleString("es-CL")}</h2>

        <Link to={`/pizza/${id}`}>
          <button>Ver más 👀</button>
        </Link>

        <button className="button-background" onClick={onAdd}>
          Añadir 🛒
        </button>
      </div>
    </div>
  );
};

export default CardPizza;
