
import { NewArri } from "../products/Products";
import { Link } from "react-router-dom";
import { getrand } from "../products/Products";
import { useState, useMemo } from "react";

export default function NewArrival(){
  const [selectsize, setselectsize]=useState("");
  const handleSize = (size) => {
      setselectsize(size);
        };
   const randomproduct = useMemo(() => getrand(), []);

    return(
      
        
        <div className="newarrival">
          <section className="newarrival-one">
          <div className="newarrival-img">
            
            <img
              src={NewArri.photo[0]}
              alt="not found"
              className="photo-0"
              />
              
          <div className="newarrival-img2">

          {NewArri.photo.slice(1).map((photo,index)=>
          
          <img key={index} src={photo} alt="not found"
          className={`photo photo-${index+1}`} />
          )}
          </div>
          </div>
          <div className="newarrival-two">
            <h4>{NewArri.productname}</h4>
            <h5>{NewArri.price}</h5>
            <p>{NewArri.about}</p>
          
          <h6>select size</h6>
          <div>
          {["S", "M", "L", "XL"].map((size) => (
           <button
              key={size}
              className={
              selectsize===size
              ? "size-btn active"
              : "size-btn"
                }
              onClick={() => handleSize(size)}
                  >
              {size}
           </button>
                   ))}
                   </div> <br />
           <button className="newarrival-button">
            Add to Cart
           </button>
           </div>
           </section>
           <section className="newarrival-three">
            <p>CURATED FOR YOU</p>
            <h2>Recommenden for you</h2>
            <Link className="newarrival-tl" to='/Products'>View all</Link>

            <div className="newarrival-t">
              {randomproduct.map((pro)=>
              <div>
                <Link to={`/product/${pro.id}`}><img src={pro.photo[0]}/></Link>
              
              <h4>{pro.productname}</h4>
              <h6>{pro.price} INR</h6>
              </div>
            )
              }
            </div>

            
           </section>

        </div>
      
      
      
    )

}

