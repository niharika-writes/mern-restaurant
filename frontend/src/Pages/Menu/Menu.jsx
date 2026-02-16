import React from 'react';
import { data } from '../../restApi.json';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';

const MenuPage = () => {
  return (
    <>
      <Navbar />
      <section className="menuPage">
        <div className="menuHeader">
          <h1>Our Culinary Collection</h1>
          <p>Discover our carefully crafted menu featuring the finest dishes from around the world</p>
          <Link to="/" className="backBtn">← Back to Home</Link>
        </div>
      
      <div className="container">
        <div className="menuGrid">
          {data[0].dishes.map((element) => (
            <div className="menuCard" key={element.id}>
              <div className="cardImage">
                <img src={element.image} alt={element.title} />
                <span className="badge">{element.category}</span>
              </div>
              <div className="cardContent">
                <h3>{element.title}</h3>
                <p className="description">Expertly prepared with locally sourced premium ingredients and authentic cooking techniques</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    </>
  );
};

export default MenuPage;
