import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';

export default function ProductCard({ product }) {
  const [selectedImage, setSelectedImage] = useState(product.images[0]);

  return (
    <div className="border p-4 rounded shadow">
      <h2 className="font-bold text-lg">{product.name}</h2>
      <p className="text-green-600 font-semibold">Price: ${product.price}</p>
      <p>Popularity: {(product.popularityScore / 20).toFixed(1)} / 5</p>

      <div className="mt-2">
        <Swiper spaceBetween={10} slidesPerView={1}>
          {product.images.map((img, i) => (
            <SwiperSlide key={i}>
              <img src={img} alt={product.name} className="w-full h-64 object-cover" />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="flex mt-2 space-x-2">
        {product.images.map((img, i) => (
          <button key={i} onClick={() => setSelectedImage(img)}>
            <img src={img} alt="color" className="w-12 h-12 object-cover border rounded" />
          </button>
        ))}
      </div>

      <img src={selectedImage} alt={product.name} className="w-full h-64 object-cover mt-2" />
    </div>
  );
}
