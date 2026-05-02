import React, { useState, useEffect } from "react";
import img1 from "./images/shopy1.jpg";
import img2 from "./images/shopy2.jpg";
import img3 from "./images/shopy3.jpg";
function Home() {
  const images = [img1, img2, img3];
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 2000); 
    return () => clearInterval(interval);
  }, [images.length]);
  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h1> Welcome to Miniworld Online Shopping 🛒 Best products at best prices!</h1>
      <img src={images[current]} alt="home" width="1000" />
    </div>
  );
}
export default Home;