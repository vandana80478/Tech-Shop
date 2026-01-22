import React from 'react';
import servicesData from '../Data/data/servicesData';
import "./Advantages.css"

function Advantages() {
  return (
    <div className="advantages">
      {servicesData.map((item) => (
        <div className="service-item" key={item.id}>
           <div className="items">  
          <a href="#">
            {item.icon} {/* directly render the JSX element from the JS file */}
          </a>

          <div className="details">
            <h4>{item.title}</h4><br/>
            <p>{item.info}</p>
          </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Advantages;
