import React from 'react'
import {data} from '../restApi.json'

const Menu = () => {
  return (
    <section className='menu' id='menu'>
      <div className="container">
        <div className="heading_section">
          <h1 className="heading">Our Popular Dishes</h1>
          <p>Handcrafted with premium ingredients and perfected through years of culinary expertise. Savor our signature dishes that blend tradition with contemporary flavors.</p>
        </div>
        <div className="dishes_container">
          {
            data[0].dishes.map(element => (
              <div className="card" key={element.id}>
                <img src={element.image} alt={element.title} />
                <h3>{element.title}</h3>
                <span className="badge">{element.category}</span>
                <p>Expertly prepared with locally sourced ingredients</p>
              </div>
            ))
          }   
        </div>
      </div>
    </section>
  )
}

export default Menu
