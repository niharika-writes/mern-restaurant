import React from 'react'
import {data} from '../restApi.json'

const WhoAreWe = () => {
  return (
    <section className='who_are_we' id='who_are_we'>
      <div className="container">
        <div className="imageBox">
          <img src="whoweare.png" alt="Our Restaurant Experience" />
        </div>
        <div className="text_banner">
          {
            data[0].who_we_are.map(element => (
              <div className="card" key={element.id}>
                <h3>{element.title}</h3>
                <p>{element.number}</p>
              </div>
            ))
          }
        </div>
      </div>
    </section> 
  )
}

export default WhoAreWe
