import { Link } from "react-router-dom";
import { Category } from "../products/Products";



export default function Collections(){
    return(
        <div>
            <div className="collection">
              <h1>The Spring Collections</h1>
              <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quas architecto, aut tenetur harum mollitia rem veniam non dolor vel, perspiciatis temporibus quaerat explicabo quasi atque.</p>
            </div>
             <Category/>
            
        </div>
    );
}

