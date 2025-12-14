import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer(){
  return (
    <footer className="border-t border-[#ebe2db] bg-offwhite">
      <div className="container py-10 flex flex-col md:flex-row justify-between items-start gap-6">
        <div>
          <div className="text-brand font-serif text-xl">YourBrand</div>
          <p className="text-sm text-warmgray mt-3 max-w-md">Hand-painted custom dresses — handmade with love. Based in India. Contact for custom orders.</p>
        </div>

        <div className="flex gap-8">
          <div>
            <div className="font-semibold text-sm mb-2">Pages</div>
            <ul className="text-sm text-warmgray">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/about">About</Link></li>
            </ul>
          </div>

          <div>
            <div className="font-semibold text-sm mb-2">Contact</div>
            <p className="text-sm text-warmgray">Phone: +91-XXXXXXXXXX</p>
            <p className="text-sm text-warmgray">Email: hello@yourbrand.com</p>
          </div>
        </div>
      </div>

      <div className="bg-cream border-t border-[#efe6dd] text-center py-4 text-sm text-warmgray">© {new Date().getFullYear()} YourBrand — All rights reserved</div>
    </footer>
  )
}
