import '../assets/style/style.css';
import React
     from 'react';
function Menu() {
  const items = [
    {
      name: "Cappuccino",
      price: 180,
      img: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=400",
      desc: "Espresso + Milk + Foam"
    },
    {
      name: "Cold Coffee",
      price: 200,
      img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400",
      desc: "Iced Coffee + Cream"
    },
    {
      name: "Filter Coffee",
      price: 80,
      img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400",
      desc: "Our Traditional"
    },
    
    {
      name: "Latte",
      price: 220,
      img: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=400",
      desc:  "Espresso"
    },
    {
      name: "Espresso",
      price: 150,
      img: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400",
      desc: "Strong Pure Shot"
    },
  ];

  return (
    <div style={{ textAlign: "center", padding: "30px" }}>
      <h1>Our Menu ☕</h1>
      

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center", marginTop: "20px" }}>
        {items.map((item) => (
          <div key={item.name} style={{ width: "220px", border: "1px solid #ddd", borderRadius: "15px", overflow: "hidden", background: "white", boxShadow: "0 5px 15px rgba(0,0,0,0.1)" }}>
            <img src={item.img} alt={item.name} style={{ width: "100%", height: "160px", objectFit: "cover" }} />
            <div style={{ padding: "15px" }}>
              <h3>{item.name}</h3>
              <p style={{ color: "#666", fontSize: "14px" }}>{item.desc}</p>
              <h4>₹{item.price}</h4>
              <button onClick={() => alert(item.name + " added! ☕")} style={{ background: "#2b1a12", color: "white", border: "none", padding: "8px 15px", borderRadius: "10px", marginTop: "10px", cursor: "pointer" }}>
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Menu;