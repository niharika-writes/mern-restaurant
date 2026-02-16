import React from "react";
import Navbar from "./Navbar";
import { Link } from "react-scroll";

const HeroSection = () => {
  return (
    <section className="heroSection" id="heroSection">
      <Navbar />
      <div className="container">
        <div className="banner">
          <h1>Exquisite Dining Awaits You</h1>
          <p>
            Experience the finest culinary creations with a modern twist on traditional flavors. 
            Our award-winning chefs craft every dish with passion and precision.
          </p>
          <Link
            to="reservation"
            spy={true}
            smooth={true}
            duration={500}
            className="cta-btn"
          >
            Reserve Table
          </Link>
        </div>
        <div className="banner imageBox">
          <img src="./hero1.png" alt="Featured Dish" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
