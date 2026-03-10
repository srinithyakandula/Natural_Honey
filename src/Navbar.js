import { Link, NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";
import { FaSearch, FaBolt, FaShoppingCart, FaUserCircle } from "react-icons/fa";
import logo from "./assets/logo.png";
import { useState, useEffect } from "react";

function Navbar({ isLoggedIn, setIsLoggedIn, cartItems, setCartItems }) {

const navigate = useNavigate();

const [showMenu, setShowMenu] = useState(false);
const [showSearch, setShowSearch] = useState(false);
const [searchText, setSearchText] = useState("");

/* LOAD CART */

useEffect(()=>{

const user = localStorage.getItem("userPhone");

if(!user){
setCartItems([]);
return;
}

fetch(`http://localhost:5000/api/cart/${user}`)
.then(res=>res.json())
.then(data=>setCartItems(data))
.catch(()=>setCartItems([]));

},[isLoggedIn,setCartItems]);


/* LOGIN */

const handleLoginClick = () => {
navigate("/login");
};


/* LOGOUT */

const handleLogout = () => {

localStorage.removeItem("userPhone");

setIsLoggedIn(false);

setCartItems([]);

navigate("/");

};


/* OPEN CART */

const goToCart = () => {

document.body.classList.add("open-cart");

};


/* SEARCH */

const toggleSearch = () => {
setShowSearch(!showSearch);
};

const handleSearch = (e) => {

if(e.key==="Enter"){

navigate(`/search?q=${searchText}`);

}

};


return (

<header className="navbar">

<div className="logo">
<Link to="/">
<img src={logo} alt="Logo"/>
</Link>
</div>

<nav className="nav-links">

<NavLink to="/">Home</NavLink>

<div className="dropdown">
<span>Shop All ▾</span>

<div className="dropdown-menu">
<Link to="/shop/honey">Honey</Link>
<Link to="/shop/ghee">Ghee</Link>
<Link to="/shop/oil">Oil</Link>
</div>

</div>

<NavLink to="/faq">FAQ</NavLink>
<NavLink to="/track-order">Track Order</NavLink>
<NavLink to="/contact">Contact Us</NavLink>

</nav>


<div className="nav-icons">

<FaSearch onClick={toggleSearch} className="search-icon"/>

{showSearch && (

<input
type="text"
className="nav-search"
placeholder="Search products..."
value={searchText}
onChange={(e)=>setSearchText(e.target.value)}
onKeyDown={handleSearch}
/>

)}


{!isLoggedIn ? (

<FaBolt className="bolt" onClick={handleLoginClick}/>

) : (

<div
className="user-menu"
onMouseEnter={()=>setShowMenu(true)}
onMouseLeave={()=>setShowMenu(false)}
>

<FaUserCircle className="user-icon"/>

{showMenu && (

<div className="logout-dropdown">
<p onClick={handleLogout}>Logout</p>
</div>

)}

</div>

)}


<div className="cart-icon" onClick={goToCart}>
<FaShoppingCart/>
</div>

</div>

</header>

);

}

export default Navbar;