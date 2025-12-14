import React from 'react'
import { useParams } from 'react-router-dom'
import GalleryGrid from '../components/GalleryGrid'
import Lightbox from '../components/Lightbox'
import { useState } from 'react'

export default function Category(){
  const { slug } = useParams()
  const [idx, setIdx] = useState(null)
  // sample data — replace with real from DB
  const data = {
    'sarees': { title: 'Hand-Painted Sarees', desc: 'Custom sarees description ...', images: ['/images/saree-1.jpg','/images/gallery1.jpg','/images/gallery2.jpg']},
    'kurtis': { title: 'Hand-Painted Kurtis', desc: 'Custom kurtis ...', images: ['/images/kurti-1.jpg','/images/gallery3.jpg']},
    // ...
  }
  const cat = data[slug] || {title: 'Category', desc: '', images: ['/images/gallery1.jpg']}
  return (
    <section className="container py-16">
      <h1 className="font-serif text-4xl">{cat.title}</h1>
      <p className="text-warmgray mt-4 max-w-2xl">{cat.desc}</p>

      <div className="mt-8">
        <GalleryGrid images={cat.images.map(s=>({src:s}))} onOpen={i=>setIdx(i)} />
      </div>

      <div className="mt-8">
        <h3 className="font-semibold">Customization Options</h3>
        <ul className="text-warmgray list-disc ml-6 mt-2">
          <li>Fabric choices</li>
          <li>Color themes</li>
          <li>Painting techniques</li>
          <li>Timelines & price ranges</li>
        </ul>
      </div>

      <div className="mt-8">
        <a href="/custom-order" className="px-6 py-3 border border-brand rounded text-brand">Request Custom Order</a>
      </div>

      <Lightbox images={cat.images.map(s=>({src:s}))} index={idx} onClose={()=>setIdx(null)} />
    </section>
  )
}
