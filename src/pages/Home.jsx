import React, {useState} from 'react'
import Hero from '../components/Hero'
import ServiceCard from '../components/ServiceCard'
import GalleryGrid from '../components/GalleryGrid'
import TestimonialSlider from '../components/TestimonialSlider'
import Lightbox from '../components/Lightbox'

const services = [
  {title: 'Hand-Painted Sarees', image: '/images/saree-1.jpg', slug:'sarees'},
  {title: 'Hand-Painted Kurtis', image: '/images/kurti-1.jpg', slug:'kurtis'},
  {title: 'Punjabi Suits', image: '/images/suit-1.jpg', slug:'punjabi-suits'},
  {title: 'Baby Dresses', image: '/images/baby-1.jpg', slug:'baby-dresses'},
  {title: 'Portrait Paintings', image: '/images/portrait-1.jpg', slug:'portraits'},
  {title: 'Other Custom Work', image: '/images/custom-1.jpg', slug:'other'},
]

const gallery = [
  {src:'/images/gallery1.jpg'}, {src:'/images/gallery2.jpg'}, {src:'/images/gallery3.jpg'},
  {src:'/images/gallery4.jpg'}, {src:'/images/gallery5.jpg'}, {src:'/images/gallery6.jpg'},
]

export default function Home(){
  const [lightIdx, setLightIdx] = useState(null)
  return (
    <div>
      <Hero/>
      <section className="container py-16">
        <h2 className="font-serif text-3xl mb-8 text-softblack">What She Offers</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map(s => <ServiceCard key={s.slug} {...s}/>)}
        </div>
      </section>

      <section className="container py-16">
        <h2 className="font-serif text-3xl mb-6">How It Works</h2>
        <div className="grid md:grid-cols-4 gap-6 text-center">
          <div className="p-6 bg-offwhite rounded">1. Choose base</div>
          <div className="p-6 bg-offwhite rounded">2. Share idea</div>
          <div className="p-6 bg-offwhite rounded">3. Preview</div>
          <div className="p-6 bg-offwhite rounded">4. Receive</div>
        </div>
      </section>

      <section className="container py-16">
        <h2 className="font-serif text-3xl mb-6">Featured Gallery</h2>
        <GalleryGrid images={gallery} onOpen={i => setLightIdx(i)} />
        <div className="mt-8 text-center">
          <a href="/gallery" className="px-6 py-3 border border-brand rounded text-brand">View Full Gallery</a>
        </div>
      </section>

      <section className="container py-16">
        <h2 className="font-serif text-3xl mb-6">Testimonials</h2>
        <TestimonialSlider />
      </section>

      <section className="container py-16">
        <div className="bg-brand-light p-12 rounded text-center">
          <h3 className="font-serif text-2xl">Ready to design your custom outfit?</h3>
          <a href="/custom-order" className="mt-6 inline-block px-6 py-3 border border-brand rounded text-brand bg-white">Start Custom Order</a>
        </div>
      </section>

      <Lightbox images={gallery} index={lightIdx} onClose={()=>setLightIdx(null)} />
    </div>
  )
}
