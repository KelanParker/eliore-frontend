import { useState } from "react";

export function ImageSlider({ images }) {
  const [activeImage, setActiveImage] = useState(images && images.length > 0 ? images[0] : null);

  if (!images || images.length === 0) {
    return (
      <div className="w-full h-full flex justify-center items-center bg-gray-50 min-h-[300px]">
        <div className="text-gray-400 text-sm font-serif">No images available</div>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col gap-4">
      <div className="w-full aspect-square overflow-hidden bg-gray-50 relative">
        <img 
          src={activeImage} 
          alt="Product" 
          className="w-full h-full object-cover"
        />
      </div>
      
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => setActiveImage(image)}
              className={`flex-shrink-0 w-20 h-20 border transition-all duration-300 ${
                activeImage === image ? 'border-black opacity-100' : 'border-transparent opacity-60 hover:opacity-100'
              }`}
            >
              <img 
                src={image} 
                alt={`Thumbnail ${index + 1}`} 
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
