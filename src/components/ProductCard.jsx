import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  return (
    <Link to={`/product/${product.id}`} className="product-card">
      <img src={product.images} alt={product.name} />
      <h4>{product.name}</h4>
      <p>${product.price}</p>
    </Link>
  );
};

export default ProductCard;