import { useState, useEffect } from "react";
import "./Home.css";

import honey1 from "../assets/honey1.jpg";
import honey2 from "../assets/honey2.jpg";

import product1 from "../assets/product1.jpg";
import product2 from "../assets/product2.jpg";
import product3 from "../assets/product3.jpg";
import product4 from "../assets/product4.jpg";

const images = [honey1, honey2];

function Home({ setCartItems }) {

  const [current, setCurrent] = useState(0);

  /* SLIDER AUTO CHANGE */

  useEffect(() => {

    const interval = setInterval(() => {

      setCurrent((prev) => (prev + 1) % images.length);

    }, 5000);

    return () => clearInterval(interval);

  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
  };


  /* PRODUCTS */

  const products = [

    { name: "Natural Honey", price: 999, image: product1 },

    { name: "Natural Ghee", price: 190, image: product2 },

    { name: "Coconut Oil", price: 180, image: product3 },

    { name: "Hair Oil", price: 254, image: product4 }

  ];


  /* ADD TO CART */

  const addToCart = async(product)=>{

    const user = localStorage.getItem("userPhone");

    if(!user){
      alert("Please login first");
      return;
    }

    try{

      const res = await fetch("http://localhost:5000/api/cart/add",{

        method:"POST",

        headers:{
          "Content-Type":"application/json"
        },

        body:JSON.stringify({

          mobile:user,
          productName:product.name,
          price:product.price,
          image:product.image

        })

      });

      const data = await res.json();

      setCartItems(data);

      alert("Added to cart");

    }catch(error){

      alert("Error adding to cart");

    }

  };


  return (

  <div className="home-container">

  {/* SLIDER */}

  <div className="slider-container">

    <button className="arrow left" onClick={prevSlide}>❮</button>

    <img
      src={images[current]}
      alt="Honey"
      className="slider-image"
    />

    <button className="arrow right" onClick={nextSlide}>❯</button>

  </div>


  {/* PRODUCTS */}

  <section className="products-section">

  <h2 className="section-title"></h2>

  <div className="products-container">

  {products.map((product, index) => (

  <div className="product-card" key={index}>

  <img src={product.image} alt={product.name} />

  <h3>{product.name}</h3>

  <p className="price">₹{product.price}</p>

  <button onClick={() => addToCart(product)}>
  Add to Cart
  </button>

  </div>

  ))}

  </div>

  </section>


  {/* WHY CHOOSE US */}

  <section className="why-section">

  <h2 className="section-title">Why Choose Us</h2>

  <div className="why-container">

  <div className="why-card">
  <h3>100% Natural</h3>
  <p>All our products are completely natural and chemical free.</p>
  </div>

  <div className="why-card">
  <h3>Farm Fresh</h3>
  <p>Products are directly sourced from trusted farmers.</p>
  </div>

  <div className="why-card">
  <h3>Premium Quality</h3>
  <p>Every product is carefully tested for best quality.</p>
  </div>

  <div className="why-card">
  <h3>Trusted by Customers</h3>
  <p>Thousands of happy customers trust our products.</p>
  </div>

  </div>

  </section>


  {/* CUSTOMER REVIEWS */}

  <section className="reviews-section">

  <h2 className="section-title">Customer Reviews</h2>

  <div className="reviews-container">

  <div className="review-card">
  ⭐⭐⭐⭐⭐
  <p>"Amazing honey quality. Very pure and tasty!"</p>
  <h4>- Ramesh</h4>
  </div>

  <div className="review-card">
  ⭐⭐⭐⭐⭐
  <p>"Best natural ghee I have ever tasted."</p>
  <h4>- Kavya</h4>
  </div>

  <div className="review-card">
  ⭐⭐⭐⭐⭐
  <p>"Products are fresh and healthy."</p>
  <h4>- Rahul</h4>
  </div>

  </div>

  </section>


  {/* FOOTER */}

  <footer className="footer">

  <h2>Contact Us</h2>

  <p>📞 +91 6281317461</p>

  <p>📧 kandula.nithya@gmail.com</p>

  <p>📍 Hyderabad, India</p>

  <p className="copyright">
  © 2026 Honey Harvest. All Rights Reserved.
  </p>

  </footer>


  </div>

  );
}

export default Home;