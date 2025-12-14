import React from 'react'

export default function GalleryGrid({images, onOpen}){
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {images.map((img, idx) => (
        <div key={idx} className="rounded overflow-hidden cursor-pointer" onClick={()=> onOpen(idx)}>
          <img src={img.src} alt={img.alt || 'gallery'} className="w-full h-64 object-cover" />
        </div>
      ))}
    </div>
  )
}
