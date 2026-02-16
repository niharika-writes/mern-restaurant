import React from "react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="banner">
          <div className="imageBox">
            <img src="about.png" alt="About Our Restaurant" />
          </div>
        </div>
        <div className="banner">
          <div>
            <h1 className="heading">About Us</h1>
            <p className="mid">
              Discover the heart of our restaurant – a culinary haven where 
              tradition meets innovation. With over two decades of experience, 
              our chefs bring passion, precision, and artistry to every plate.
            </p>
            <p className="mid">
              From hand-selected ingredients to expert preparation techniques, 
              we believe in delivering an unforgettable dining experience that 
              celebrates authentic flavors and modern creativity. Every meal is 
              a journey through taste and culture.
            </p>
            <Link to="/" className="cta-button">
              Explore Full Menu
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
