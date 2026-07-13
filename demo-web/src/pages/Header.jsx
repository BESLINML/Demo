
import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "./CartContext"; 


function Header(){
    return(
        <div className="head">
            
                  <Link to="/Home" className="head-one"><h2>BESLIN M L</h2></Link>
                <div className="head-two">
                  <Link className='head-three' to="/Collections"  >COLLECTIONS</Link>  
                  <Link className='head-three' to="/NewArrival">NEW ARRIVALS</Link>
                  <Link className='head-three' to="/Essential">ESSENTIAL </Link>
                  <Link className='head-three' to="About">ABOUT</Link>
                </div>
                
                <div className="head-four">
                  <Link><i class="bi bi-search"></i></Link>
                  <Link ><i class="bi bi-person"></i></Link>
                  <Link to={"/Cart"}><i class="bi bi-cart"></i> </Link>
                </div>
 
                
   
            
        </div>

    );
}

export default Header;