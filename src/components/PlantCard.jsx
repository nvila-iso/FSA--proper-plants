import { useCart } from "./CartContext";

const PlantCard = ({ plant }) => {
  const { addCartItem } = useCart();
  return (
    <div className="card">
      <h1>{plant.image}</h1>
      <h2>{plant.name}</h2>
      <button onClick={() => addCartItem(plant)}>Add to cart</button>
    </div>
  );
};

export default PlantCard;
