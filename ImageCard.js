import React from 'react';
import './Gallery.css';

const ImageCard = ({ url, title, description }) => {
  return (
    <div className="image-card">
      <div className="image-container">
        <img src={url} alt={title} className="card-img" />
      </div>
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-description">{description}</p>
      </div>
    </div>
  );
};

export default ImageCard;