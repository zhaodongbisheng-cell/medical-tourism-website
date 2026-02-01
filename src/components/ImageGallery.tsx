import React from 'react';

interface ImageGalleryProps {
  title: string;
  images: {
    src: string;
    alt: string;
    caption: string;
  }[];
}

const ImageGallery: React.FC<ImageGalleryProps> = ({ title, images }) => {
  return (
    <div className="image-gallery">
      <h2>{title}</h2>
      <div className="gallery-container">
        {images.map((image, index) => (
          <div key={index} className="gallery-item">
            <img src={image.src} alt={image.alt} className="gallery-image" />
            <p className="gallery-caption">{image.caption}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImageGallery;