import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function ServiceCard({title, image, slug}){
  return (
    <motion.div whileHover={{ scale: 1.02 }} className="rounded-lg overflow-hidden border border-[#efe7e0]">
      <Link to={`/services/${slug}`}>
        <img src={image} className="h-56 w-full object-cover" alt={title}/>
        <div className="p-4 bg-offwhite">
          <h3 className="font-serif text-xl text-softblack">{title}</h3>
        </div>
      </Link>
    </motion.div>
  )
}
