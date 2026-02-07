import React, { useState, useEffect } from "react";

const heroImages = [
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&fit=crop&w=2074&q=80",
  "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&fit=crop&w=2080&q=80",
  "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?ixlib=rb-4.0.3&fit=crop&w=2070&q=80",
  "https://images.unsplash.com/photo-1578683015141-399040e65fa4?ixlib=rb-4.0.3&fit=crop&w=2070&q=80"
];

export default function Hero() {
  const [bgImage, setBgImage] = useState('');

  useEffect(() => {
    setBgImage(heroImages[Math.floor(Math.random() * heroImages.length)]);
  }, []);

  return (
    <section className="hero" style={{backgroundImage: `url(${bgImage})`}}>
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1>Luxury Redefined</h1>
        <p>Experience 5-star comfort with world-class amenities</p>
        <div className="hero-buttons">
          <a href="#booking" className="btn-primary">Book Now</a>
          <a href="#rooms" className="btn-secondary">View Rooms</a>
        </div>
      </div>
    </section>
  );
}
