import { createContext, useMemo, useState } from "react";
import { pizzas as pizzasData } from "../pizzas";

export const PizzasContext = createContext();

const PizzasProvider = ({ children }) => {
  // Guardamos las pizzas en estado (por si mañana lo cambias a fetch)
  const [pizzas] = useState(pizzasData);

  // Helper: buscar pizza por id
  const getPizzaById = (id) => pizzas.find((p) => p.id === id);

  // (opcional) diccionario por id para búsquedas rápidas
  const pizzasById = useMemo(() => {
    const map = {};
    pizzas.forEach((p) => (map[p.id] = p));
    return map;
  }, [pizzas]);

  return (
    <PizzasContext.Provider value={{ pizzas, getPizzaById, pizzasById }}>
      {children}
    </PizzasContext.Provider>
  );
};

export default PizzasProvider;
