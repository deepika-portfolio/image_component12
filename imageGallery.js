import React from 'react';
import ImageCard from './ImageCard';
import { imageData } from './ImageData';
import './Gallery.css';

const ImageGallery = () => {
  return (
    <div className="gallery-container">
      <h2 className="gallery-heading">Dynamic Photo Gallery</h2>
      <div className="gallery-grid">
        {imageData.map((image) => (
          <ImageCard 
            key={image.id} // Important for React's rendering optimization
            url={image.url}
            title={image.title}
            description={image.description}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageGallery;