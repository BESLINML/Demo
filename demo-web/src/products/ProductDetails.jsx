import { useParams, useNavigate } from "react-router-dom";
import AllProducts from "../Allproducts/AllProducts";
import { Relateproduct } from "./Relatedshow";
import { useContext, useState } from "react";
import { CartContext } from "../pages/CartContext";
import { useMemo } from "react";


export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  const [message, setMessage] = useState("");
  const [selectedSize, setSelectedSize] = useState("");

  const product = AllProducts.find(
    (item) => item.id === Number(id)
      );

  const relatedProducts = useMemo(() => {
        return Relateproduct(product);
        }, [product]);
  
   const handleAddToCart = () => {
      if (selectedSize === "") {
       alert("Please select a size.");
       return;
       }

        addToCart({
        ...product,
        selectedSize,
        });

       setMessage("✅ Product added to cart!");

        setTimeout(() => {
        setMessage("");
       }, 2000);
     };

  if (!product) return <h2>Product not found</h2>;

  return (
    <div className="">
      
    <div className="productdetails">
      <div className="productdetails-im">
        <img
         src={product.photo[0]}
         alt={product.productname}
       />
       </div>
        <div className="productdetails-one">
        <h2>{product.productname}</h2>
        <h3>₹{product.price}</h3>
        <h6>{product.category}</h6>
         <p>{product.about}</p>
        

        <h5>Size</h5>
       {product.size.map((size) => (
      <button
        key={size}
        className={selectedSize === size ? "size-btn active" : "size-btn"}
        onClick={() => setSelectedSize(size)}
         >
        {size}
      </button>
            ))} 
            <br />

        <button className="productdetails-button" onClick={handleAddToCart}>
             Add To Cart
        </button>

        {message && <p className="success-message">{message}</p>}
        </div>
    </div>

      

    <h2>Related Products</h2>

     <div className="products">
          {relatedProducts.map((item) => (
         <div
             key={item.id}
             className="product-card"
             onClick={() => navigate(`/product/${item.id}`)}
               >
             <img src={item.photo[0]} alt={item.productname} />
             <h3>{item.productname}</h3>
             <p>₹{item.price}</p>
        </div>
            ))}
    </div>
    </div>
  );
}