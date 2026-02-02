import { useEffect, useState } from "react";
import "./HotDeals.css";

export default function HotDeals({ cart, setCart ,searchText}) {

  const [products, setProducts] = useState([]);
  const addToCart = (id) => {
    setCart(prev => ({
      ...prev,
      [id]: 1
    }));
  };
  
  const updateQty = (id, change) => {
    setCart(prev => {
      const qty = (prev[id] || 0) + change;
  
      if (qty <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
  
      return {
        ...prev,
        [id]: qty
      };
    });
  };



  

  useEffect(() => {

     /*
  const fetchHotDeals = async () => {
    try {
      const res = await fetch("HOT_DEALS_API_URL");
      const data = await res.json();

      // expected response shape:
      // { products: [...] }
      setProducts(data.products);
    } catch (error) {
      console.error("HotDeals API error", error);
    }
  };

  fetchHotDeals();
  */
    
    setProducts([
        {
          id: 1,
          name: "Tender Coconut",
          qty: "1 Piece",
          price: 59,
          oldPrice: 74,
          discount: "20% OFF",
          image: "https://media.istockphoto.com/id/1984790618/photo/bunch-of-raw-tender-coconuts-in-summer.jpg?s=2048x2048&w=is&k=20&c=rCJjm_NRygO34IFfmgQZeBIGcTB8A6ySsLSfTYxIEqk=",
        },
        {
          id: 2,
          name: "Indian Tomato",
          qty: "500 g",
          price: 16,
          oldPrice: 20,
          discount: "20% OFF",
          image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce",
        },
        {
          id: 3,
          name: "Crystal Sugar",
          qty: "1 kg",
          price: 53,
          oldPrice: 80,
          discount: "33% OFF",
          image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTa9LxYkUBk-a7sB_cQHbg2FF3iES0JeP93kUpgJvtWYR8ecYMIQwEZWkLue4C7X-cSJ0A3iaf2ExmcTFv4XdvuPl10fbQaBc_WICu3clYVbg1H8s91SB1o",
        },
        {
          id: 4,
          name: "Green Chilli",
          qty: "100 g",
          price: 14,
          oldPrice: 18,
          discount: "22% OFF",
          image: "https://media.istockphoto.com/id/1153163304/photo/green-chili.webp?a=1&b=1&s=612x612&w=0&k=20&c=Au9MT-Ashat6_UDqNk22QZmoKWJh73uM0VzMR4rAOgA=",
        },
        {
          id: 5,
          name: "Fresh Eggs",
          qty: "6 Pieces",
          price: 49,
          oldPrice: 75,
          discount: "34% OFF",
          image: "https://images.unsplash.com/photo-1587486913049-53fc88980cfc",
        },
        {
          id: 6,
          name: "Coriander Leaves",
          qty: "1 Bunch",
          price: 10,
          oldPrice: 13,
          discount: "23% OFF",
          image: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_600/NI_CATALOG/IMAGES/CIW/2026/1/21/b6aaa4a1-7478-4d58-90cd-d60827750079_Coriander_1.png",
        },
        {
          id: 7,
          name: "Button Mushroom",
          qty: "200 g",
          price: 60,
          oldPrice: 75,
          discount: "20% OFF",
          image: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_600/NI_CATALOG/IMAGES/ciw/2025/12/19/65a12a48-6292-408c-9025-43c08763fd1c_ZZLWIWRB30_MN_18122025.png",
        },
        {
          id: 8,
          name: "Red Carrot",
          qty: "500 g",
          price: 31,
          oldPrice: 39,
          discount: "20% OFF",
          image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=1080/da/cms-assets/cms/product/fb326622-ff7c-4c01-8705-778e458b67fe.png",
        },
      ]);
      
  }, []);

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchText.toLowerCase())
  );
  

  return (
    <section className="hotdeals">
      <div className="hotdeals-header">
        <h2>Hot deals</h2>
        <span className="see-all">See All →</span>
      </div>

      <div className="hotdeals-list">
      {filteredProducts.map(product => (
          <div className="product-card" key={product.id}>
            <div className="image-wrapper">
              <img src={product.image} alt={product.name} />
              {cart[product.id] ? (
  <div className="qty-control">
    <button onClick={() => updateQty(product.id, -1)}>-</button>
    <span>{cart[product.id]}</span>
    <button onClick={() => updateQty(product.id, 1)}>+</button>
  </div>
) : (
  <button
    className="add-btn"
    onClick={() => addToCart(product.id)}
  >
    +
  </button>
)}

            </div>

            <div className="product-info">
              <p className="name">{product.name}</p>
              <p className="qty">{product.qty}</p>

              <div className="price-row">
            <div className="price-info">
            <span className="price">₹{product.price}</span>
            <span className="old-price">₹{product.oldPrice} </span>
          </div>
        </div>

              <p className="discount">{product.discount}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
