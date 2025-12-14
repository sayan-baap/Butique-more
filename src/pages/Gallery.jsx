import React, {useState} from 'react'
import GalleryGrid from '../components/GalleryGrid'
import Lightbox from '../components/Lightbox'

const all = [
  {src:'/images/gallery1.jpg'},{src:'/images/gallery2.jpg'},{src:'/images/gallery3.jpg'},
  {src:'/images/gallery4.jpg'},{src:'/images/gallery5.jpg'},{src:'/images/gallery6.jpg'},
]

export default function Gallery(){
  const [filter, setFilter] = useState('All')
  const [idx,setIdx] = useState(null)

  const filtered = all // you would filter by tags in real data
  return (
    <section className="container py-16">
      <h1 className="font-serif text-4xl mb-6">Gallery</h1>
      <div className="mb-6 flex gap-4">
        {['All','Sarees','Kurtis','Baby','Portraits'].map(f=>(
          <button key={f} onClick={()=>setFilter(f)} className={`px-4 py-2 text-sm rounded ${filter===f ? 'bg-brand text-white' : 'bg-offwhite'}`}>{f}</button>
        ))}
      </div>

      <GalleryGrid images={filtered} onOpen={i=>setIdx(i)} />
      <Lightbox images={filtered} index={idx} onClose={()=>setIdx(null)} />
    </section>
  )
}
