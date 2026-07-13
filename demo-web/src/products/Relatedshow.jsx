  import AllProducts from "../Allproducts/AllProducts"
  import Cate from "./Cate"
  import { useNavigate } from "react-router-dom";


export function Relateproduct(product) {
  if (!product) return [];

  return AllProducts.filter(
    (item) =>
      item.category === product.category &&
      item.id !== product.id
  )
    .sort(() => Math.random() - 0.5)
    .slice(0, 4);
}

  export default function Relatedshow({
      product,
      relatedProducts,
      onSelect,

    categories,
    selectedCategories,
    handleCategory,
    selectedSizes,
    handleSize,
    price,
    setPrice,
  }){
    const navigate = useNavigate();
      return(
          <div>
          <Cate
          categories={categories}
          selectedCategories={selectedCategories}
          handleCategory={handleCategory}
          selectedSizes={selectedSizes}
          handleSize={handleSize}
          price={price}
          setPrice={setPrice}
        />


      {product && (
  <div className="product-details">
    <img
      src={product.photo[0]}
      alt={product.productname}
    />

    <h2>{product.productname}</h2>

    <p>{product.category}</p>

    <h3>₹{product.price}</h3>

    <p>Size: {product.size.join(", ")}</p>

    <button>Add To Cart</button>
  </div>
)}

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
      
  )};