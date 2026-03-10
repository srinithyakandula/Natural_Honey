import "./ShopAll.css";

function ShopAll() {

  const products = [
    {
      id: 1,
      name: "Natural Honey",
      price: "₹350",
      image: "/images/honey.jpg"
    },
    {
      id: 2,
      name: "Desi Cow Ghee",
      price: "₹750",
      image: "/images/ghee.jpg"
    },
    {
      id: 3,
      name: "Cold Pressed Oil",
      price: "₹450",
      image: "/images/oil.jpg"
    },
    {
      id: 4,
      name: "Organic Millets",
      price: "₹280",
      image: "/images/millets.jpg"
    }
  ];

  return (

    <div className="shop-container">

      <h2 className="shop-title">Shop All Products</h2>

      <div className="product-grid">

        {products.map((product) => (

          <div className="product-card" key={product.id}>

            <img src={product.image} alt={product.name} />

            <h3>{product.name}</h3>

            <p>{product.price}</p>

            <button>Add to Cart</button>

          </div>

        ))}

      </div>

    </div>

  );
}

export default ShopAll;