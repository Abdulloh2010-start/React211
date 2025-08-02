import { useParams } from "react-router-dom";
import products from "../data/products.json";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const ProductPage = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));

  if (!product) return <h2>Product not found</h2>;

  return (
    <>
      <Navbar />
      <div className="container product-detail">
        <div className="left">
          <img src={product.images} alt={product.name} />
          <div className="thumbnails">
            {[...Array(4)].map((_, i) => (
              <img key={i} src={product.thumbnail} alt={`thumb ${i}`} />
            ))}
          </div>
        </div>
        <div className="right">
          <h2>{product.name}</h2>
          <p className="price">${product.price}</p>
          <button>Add to Cart</button>
          <button className="buy">Buy Now</button>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ProductPage;