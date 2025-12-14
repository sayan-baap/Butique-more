import React from 'react'
import { motion } from 'framer-motion'

const testimonials = [
  {name: 'Meera, Mumbai', text: 'Loved my saree — the painting is gorgeous!'},
  {name: 'Anjali, Delhi', text: 'Custom design exactly as described. Highly recommend.'},
  {name: 'Ria, Kolkata', text: 'So many compliments on my kurti — absolutely beautiful.'}
];

export default function TestimonialSlider(){
  return (
    <div className="grid md:grid-cols-3 gap-6">
      {testimonials.map((t,i)=>(
        <motion.blockquote key={i} initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{delay: i*0.15}} className="p-6 border rounded-lg bg-white shadow-soft">
          <p className="text-warmgray">“{t.text}”</p>
          <footer className="mt-4 text-sm text-warmgray font-semibold">{t.name}</footer>
        </motion.blockquote>
      ))}
    </div>
  )
}
