import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './pages/Home';
import './App.css'
import Header from './pages/Header';
import Footer from "./pages/Footer";
import Collections from "./pages/Collections";
import NewArrival from "./pages/NewArrival";
import Products from "./products/Products";
import { Category } from "./products/Products";
import ProductDetails from "./products/ProductDetails";
import Cart from "./pages/Cart";



function App() {
 

  return (
     <>
    <BrowserRouter>
      <Header />
      <Routes>
      
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/newArrival" element={<NewArrival/>}/>
        <Route path="/home" element={<Home/>}/>
        <Route path="/collections" element={<Collections/>}/>
        <Route path="/category" element={<Category/>}/>
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        
        
      </Routes>
      <Footer/>
    </BrowserRouter>
    </> 
     
  );
  
}

export default App;
