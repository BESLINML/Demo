import AllProducts from "../Allproducts/AllProducts";
import { useState } from "react";
import Relatedshow from "./Relatedshow";
import Cate from "./Cate";
import { Relateproduct } from "./Relatedshow";
import { useNavigate } from "react-router-dom";

export default function Products() {
  return (
    <div className="products">
      {AllProducts.map((product) => (
        <div key={product.id} className="product-card"
        >
          <img src={product.photo[0]} alt={product.productname} />
  
          <h3>{product.productname}</h3>
          <h4>₹{product.price}</h4>
        </div>
      ))}
    </div>
  );
}

export const front = AllProducts.filter((product,index,array)=>
               index===array.findIndex(item=>item.category===product.category)
);

export const NewArri = [...AllProducts]
  .sort((a, b) => b.id - a.id)[0];



export function getrand(){

  const rand=AllProducts.reduce((temp,product)=>{
  if(!temp[product.category]){
      temp[product.category]=[];
  }
  temp[product.category].push(product);
  return temp;
 },{});

  return Object.values(rand).map((products)=>{
    const randIndex=Math.floor(Math.random()*products.length);
    return products[randIndex];
  });


}



export function Category() {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [price, setPrice] = useState(5000);


   const navigate = useNavigate();
  
  // Get unique categories
  const categories = [
    ...new Set(AllProducts.map((item) => item.category)),
  ];

  // Category handler
  const handleCategory = (category) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(
        selectedCategories.filter((item) => item !== category)
      );
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };

  // Size handler
  const handleSize = (size) => {
    if (selectedSizes.includes(size)) {
      setSelectedSizes(
        selectedSizes.filter((item) => item !== size)
      );
    } else {
      setSelectedSizes([...selectedSizes, size]);
    }
  };

  const filteredProducts = AllProducts.filter((item) => {
    const categoryMatch =
      selectedCategories.length === 0 ||
      selectedCategories.includes(item.category);

    const sizeMatch =
      selectedSizes.length === 0 ||
      selectedSizes.some((size)=>item.size.includes(size));

    const priceMatch = item.price <= price;

    return categoryMatch && sizeMatch && priceMatch;
  });
    
  return (
     <div className="produ">
       <aside className="cate">
        <Cate 
            categories={categories}
            selectedCategories={selectedCategories}
            handleCategory={handleCategory}
            selectedSizes={selectedSizes}
            handleSize={handleSize}
            price={price}
            setPrice={setPrice}/>
        </aside>

       <section className="products">
       

        {filteredProducts.map((product) => (

          <div key={product.id}
           className="product-card"
           onClick={() => navigate(`/product/${product.id}`)}>

            <img
              src={product.photo[0]}
              alt={product.productname}
            />

            <h3>{product.productname}</h3>

            <p>{product.category}</p>

              <h4>₹{product.price}</h4>

          </div>

         ))}

       </section>
      </div>

    
  );
}