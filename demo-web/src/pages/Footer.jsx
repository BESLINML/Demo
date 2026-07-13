
import { Link } from "react-router-dom";

function Footer(){
    return(
   <div className="foo">
    
        <div className="foo-one">
          <h3>LUXE EDIT</h3>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure eligendi odio facere. Reiciendis, esse aspernatur?</p> 
          <div className="foo-o">
            <Link><i class="bi bi-globe-americas"></i></Link>
            <Link><i class="bi bi-envelope-fill"></i></Link>
            <Link><i class="bi bi-share-fill"></i></Link>
          </div>
        </div>
   
     <div className="foo-two">
       <h6>NAVIGATION</h6>
       <Link className="foo-f">Collections</Link>
       <Link className="foo-f">New Arrivals</Link>
       <Link className="foo-f">Essential</Link>
       <Link className="foo-f">Sustainability</Link>
       </div> 

      <div className="foo-three">
       <h6>INFORMATION</h6>
       <Link className="foo-f">Privacy policy</Link>
       <Link className="foo-f">Terms of service</Link>
       <Link className="foo-f">Shipping & Returns</Link>
       <Link className="foo-f">Contact us</Link>
       </div>
   
   </div>
    );
}

export default Footer;