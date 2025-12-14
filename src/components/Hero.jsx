import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function Hero(){
  return (
    <section className="min-h-[70vh] flex items-center">
      <div className="container grid md:grid-cols-2 gap-10 items-center">
        <motion.div initial={{opacity:0, x:-20}} animate={{opacity:1, x:0}} transition={{duration:0.7}}>
          <h1 className="text-4xl md:text-6xl font-serif leading-tight text-softblack">Hand-Painted Custom Dresses<br/><span className="text-brand-light">Made Just for You</span></h1>
          <p className="mt-6 text-base text-warmgray max-w-lg">Every piece is painted by hand in our studio — sarees, kurtis, Punjabi suits, baby dresses and portraits. Tell us your idea and we’ll make it real.</p>
          <div className="mt-8 flex gap-4">
            <Link to="/custom-order" className="px-6 py-3 border border-brand rounded text-brand">Start Custom Order</Link>
            <Link to="/gallery" className="px-6 py-3 bg-brand text-white rounded">View Gallery</Link>
          </div>
        </motion.div>

        <motion.div initial={{opacity:0, scale:0.98}} animate={{opacity:1, scale:1}} transition={{duration:0.8}}>
          <div className="rounded-lg overflow-hidden shadow-soft">
            <img src="/images/hero-saree.jpg" alt="hand painted saree" className="w-full object-cover h-[420px]" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
