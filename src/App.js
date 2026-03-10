import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./Navbar";
import Cart from "./pages/Cart";

import Home from "./pages/Home";
import ShopAll from "./pages/ShopAll";
import FAQ from "./pages/FAQ";
import TrackOrder from "./pages/TrackOrder";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Search from "./pages/Search";

import ProtectedRoute from "./ProtectedRoute";

function App() {

const [isLoggedIn, setIsLoggedIn] = useState(
localStorage.getItem("userPhone") ? true : false
);

/* CART STATE */

const [cartItems, setCartItems] = useState([]);

useEffect(()=>{

const user = localStorage.getItem("userPhone");

if(!user) return;

fetch(`http://localhost:5000/api/cart/${user}`)
.then(res=>res.json())
.then(data=>setCartItems(data))
.catch(()=>setCartItems([]));

},[isLoggedIn]);


return (

<Router>

<Navbar
isLoggedIn={isLoggedIn}
setIsLoggedIn={setIsLoggedIn}
cartItems={cartItems}
setCartItems={setCartItems}
/>

<Cart
cartItems={cartItems}
setCartItems={setCartItems}
/>

<Routes>

<Route
path="/"
element={<Home setCartItems={setCartItems}/>}
/>

<Route
path="/shop"
element={<ShopAll setCartItems={setCartItems}/>}
/>

<Route path="/search" element={<Search/>}/>

<Route path="/faq" element={<FAQ/>}/>

<Route
path="/contact"
element={
<ProtectedRoute>
<Contact/>
</ProtectedRoute>
}
/>

<Route
path="/track-order"
element={
<ProtectedRoute>
<TrackOrder/>
</ProtectedRoute>
}
/>

<Route
path="/login"
element={<Login setIsLoggedIn={setIsLoggedIn}/>}
/>

</Routes>

</Router>

);

}

export default App;