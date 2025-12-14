import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Services from './pages/Services'
import Category from './pages/Category'
import Gallery from './pages/Gallery'
import About from './pages/About'
import Contact from './pages/Contact'
import CustomOrder from './pages/CustomOrder'

export default function App(){
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/services" element={<Services/>} />
          <Route path="/services/:slug" element={<Category/>} />
          <Route path="/gallery" element={<Gallery/>} />
          <Route path="/about" element={<About/>} />
          <Route path="/contact" element={<Contact/>} />
          <Route path="/custom-order" element={<CustomOrder/>} />
        </Routes>
      </main>
      <Footer/>
    </div>
  )
}
