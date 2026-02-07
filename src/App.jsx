import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Rooms from "./components/Rooms";
import Booking from "./components/Booking";
import Features from "./components/Features";
import Footer from "./components/Footer";

import "./styles.css";

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Features />
      <Rooms />
      <Booking />
      <Footer />
    </div>
  );
}

export default App;
