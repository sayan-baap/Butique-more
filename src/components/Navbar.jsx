import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Navbar(){
  const loc = useLocation();
  return (
    <header className="bg-cream border-b border-[#ebe2db]">
      <div className="container flex items-center justify-between py-4">
        <Link to="/" className="text-brand font-serif text-2xl">YourBrand</Link>
        <nav className="hidden md:flex gap-6 items-center text-sm">
          <Link className={loc.pathname==='/'? 'text-brand' : 'text-warmgray'} to="/">Home</Link>
          <Link className={loc.pathname.startsWith('/services')? 'text-brand' : 'text-warmgray'} to="/services">Services</Link>
          <Link className={loc.pathname==='/gallery'? 'text-brand' : 'text-warmgray'} to="/gallery">Gallery</Link>
          <Link className={loc.pathname==='/about'? 'text-brand' : 'text-warmgray'} to="/about">About</Link>
          <Link className="text-warmgray" to="/contact">Contact</Link>
          <Link to="/custom-order" className="px-4 py-2 border border-brand rounded-md text-brand">Start Custom Order</Link>
        </nav>

        <div className="md:hidden">
          <Link to="/custom-order" className="px-3 py-2 border border-brand rounded text-xs">Order</Link>
        </div>
      </div>
    </header>
  )
}
