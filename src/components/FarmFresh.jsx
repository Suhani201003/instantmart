import { useEffect, useState } from "react";

import "./FarmFresh.css";


function FarmFresh() {
  const [items, setItems] = useState([]);
  const [cart, setCart] = useState({});

  const addToCart = (id) => { setCart({ ...cart, [id]: 1 }); }; const updateQty = (id, change) => { setCart(prev => { const qty = (prev[id] || 0) + change; if (qty <= 0) { const copy = { ...prev }; delete copy[id]; return copy; } return { ...prev, [id]: qty }; }); };


  useEffect(() => {


     /*
  const fetchFarmFresh = async () => {
    try {
      const res = await fetch("FARM_FRESH_API_URL");
      const data = await res.json();

      setProducts(data.products);
    } catch (error) {
      console.error("FarmFresh API error", error);
    }
  };

  fetchFarmFresh();
  */

  
    setItems([
        {
          id: 1,
          name: "Adrak (Ginger)",
          qty: "200 g",
          price: 27,
          image: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_600/NI_CATALOG/IMAGES/CIW/2024/11/29/d5d7ccb9-05a8-42b9-a1bc-1a552bbabd2c_666976.jpg",
        },
        {
          id: 2,
          name: "Button Mushroom",
          qty: "200 g",
          price: 60,
          image: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_600/NI_CATALOG/IMAGES/ciw/2025/11/20/58748186-9fe2-4359-b1c1-aafcd6bb3f13_HRWX9BWGCF_MN_20112025.jpg",
        },
        {
          id: 3,
          name: "Hara Pyaz (Spring Onion)",
          qty: "1 Gaddi",
          price: 23,
          image: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/NI_CATALOG/IMAGES/ciw/2025/12/19/6759f1d6-de42-44b2-b8d3-b86ada923521_IK4WWTVO85_MN_18122025.png",
        },
        {
          id: 4,
          name: "Methi Patta",
          qty: "1 Gaddi",
          price: 24,
          image: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_600/412fa1971a6753dd37051f8cefc7c018",
        },
        {
          id: 5,
          name: "Desi Gajar (Red Carrot)",
          qty: "500 g",
          price: 31,
          image: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_600/NI_CATALOG/IMAGES/ciw/2025/11/20/07ad27a4-82dc-4903-a3f2-8350d359b876_WTUNZSYDUT_MN_20112025.jpg",
        },
        {
          id: 6,
          name: "Amla",
          qty: "250 g",
          price: 45,
          image: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_600/NI_CATALOG/IMAGES/ciw/2025/12/19/f9c7b385-c209-4677-be90-847af539001c_MOACWID769_MN_18122025.png",
        },
        {
            id: 7,
            name: "Kitkat",
            qty: "38.5g",
            price: 45,
            image: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/NI_CATALOG/IMAGES/CIW/2026/1/30/35656ed7-3e96-453d-aab6-e49a91292a4e_1795_1.png",
          },
      ]);
      
  }, []);

  return (
    <section className="farmfresh">
      <div className="farmfresh-header">
        <h2>Daily Farm Fresh</h2>
        <span className="see-all">See All →</span>
      </div>

      <div className="farmfresh-list">
        {items.map(item => (
          <div className="product-card" key={item.id}>
            <div className="image-wrapper">
              <img src={item.image} alt={item.name} />
            </div>

            <div className="product-info">
              <p className="name">{item.name}</p>
              <p className="qty">{item.qty}</p>
              <div className="price-row">
  <span className="price">₹{item.price}</span>

  {cart[item.id] ? (
    <div className="qty-control">
      <button onClick={() => updateQty(item.id, -1)}>-</button>
      <span>{cart[item.id]}</span>
      <button onClick={() => updateQty(item.id, 1)}>+</button>
    </div>
  ) : (
    <button
      className="add-btn"
      onClick={() => addToCart(item.id)}
    >
      ADD
    </button>
  )}
</div>

            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FarmFresh;
