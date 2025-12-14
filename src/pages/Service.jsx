import React from 'react'
import ServiceCard from '../components/ServiceCard'

const services = [
  {title: 'Hand-Painted Sarees', image: '/images/saree-1.jpg', slug:'sarees'},
  {title: 'Hand-Painted Kurtis', image: '/images/kurti-1.jpg', slug:'kurtis'},
  {title: 'Punjabi Suits', image: '/images/suit-1.jpg', slug:'punjabi-suits'},
  {title: 'Baby Dresses', image: '/images/baby-1.jpg', slug:'baby-dresses'},
  {title: 'Portrait Paintings', image: '/images/portrait-1.jpg', slug:'portraits'},
  {title: 'Other Custom Work', image: '/images/custom-1.jpg', slug:'other'},
]

export default function Services(){
  return (
    <section className="container py-16">
      <h1 className="font-serif text-4xl">Services</h1>
      <p className="text-warmgray mt-4 max-w-2xl">We create bespoke hand-painted garments. Click a category for details and sample gallery.</p>

      <div className="grid md:grid-cols-3 gap-6 mt-8">
        {services.map(s => <ServiceCard key={s.slug} {...s} />)}
      </div>
    </section>
  )
}
