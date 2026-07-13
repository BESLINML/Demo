
import { BrowserRouter, Routes, Route } from "react-router-dom";
import front1 from '../assets/front1.jpg';
import front2 from '../assets/front2.webp';
import { front } from "../products/Products";
import { Link } from "react-router-dom";
import Products from "../products/Products";
import { Category } from "../products/Products";



function Home(){
    return(
        <div>
            <div className="hom-one"
                   style={{
                    backgroundImage: `url(${front1})`,
                            }}>
                    <div className="hom-o" >
                    <p >Lorem ipsum dolor sit</p>
                    <h1>Lorem ipsum dolor sit amet</h1>
                
                     <div className="hom-on">  
                       <button className="button1">Explore Collection</button> 
                       <button className="button2">view lookbook</button>
                     </div>
                   </div>               
           </div>
        
        
            <div className="hom-two">
            
                <div className="hom-t">
                    <h3>Lorem ipsum dolor sit amet adipisicingLorem ipsum, dolor sit amet consectetur adipisicing elit.  elit. Adipisci architecto aliquid ut eaque minus excepturi!</h3>
                </div>
                <div className="hom-tw">
                    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit.Lorem ipsum, dolor sit amet consectetur adipisicing elit. Lorem ipsum, dolor sit amet consectetur adipisicing elit. Lorem ipsum, dolor sit amet consectetur adipisicing elit. Lorem ipsum, dolor sit amet consectetur adipisicing elit.  Perspiciatis delectus harum tempora repudiandae, quo corporis accusantium. Hic iure voluptate voluptatibus reiciendis et excepturi minus, iusto in perferendis accusantium, sapiente deleniti!</p>
                     <a href="">Our heritage</a>
                </div>
             </div>
            
        
        
            <div className="hom-three">
            
                <h6>CURRENT CURATION</h6>
                <h3>NEW ARRIVALS</h3>
                <Link className="hom-tl" to='/Category'>View All</Link>

                <div className="hom-th">
                     {front.map((product) => (
                  <div className="hom-thre" key={product.id}
                  >
                     <Link to={`/product/${product.id}`}><img src={product.photo[0]} alt={product.productname} /></Link>
                     <h4>{product.productname}</h4>
                     <h6>₹{product.price}</h6>
                   </div>
                
                   ))}
               </div>

            </div>
                  
            
        
        <section>
            <div
            className="hom-four"
                   style={{
                    backgroundImage: `url(${front2})`,
                            }}>
            <  div className="hom-f">
                
                <h6>private invitation</h6>
                <h1>The Archive sale</h1>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.psum dolor sit amet consectetur adipisicing elit.psum dolor sit amet consectetur adipisicing elit.psum dolor sit amet consectetur adipisicing elit.psum dolor sit amet consectetur adipisicing elit. Totam recusandae tempore sed dignissimos nihil corrupti.</p>
                <button>Access the sale</button>
              </div>
            </div>
        </section>
        <section>
            <div className="hom-five">
              <h2>Stay Curated</h2>
              <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Voluptatibus, ea.</p>
              <div className="hom-fi">
              <input type="email"
              placeholder="Enter your Email"/>
              <button>Subscribe</button>
              </div>
            </div>
        </section>
        </div>
    );
};

export default Home;