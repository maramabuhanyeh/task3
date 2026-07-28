import React, { useState } from 'react';

function Card({ title, description, image }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="card-image-container">
        <img src={image} alt={title} />
        {isHovered && (
          <div className="play-button-overlay">
            <div className="play-icon">▶</div>
          </div>
        )}
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default Card;