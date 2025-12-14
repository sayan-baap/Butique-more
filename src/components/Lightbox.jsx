import React from 'react'

export default function Lightbox({images, index, onClose}){
  if(index === null) return null;
  const img = images[index];
  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center" onClick={onClose}>
      <div className="max-w-4xl max-h-[90vh]">
        <img src={img.src} alt={img.alt || ''} className="w-full h-auto object-contain"/>
      </div>
    </div>
  )
}
