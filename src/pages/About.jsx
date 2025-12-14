import React from 'react'

export default function About(){
  return (
    <section className="container py-16">
      <h1 className="font-serif text-4xl">About the Artist</h1>
      <div className="mt-6 grid md:grid-cols-2 gap-8">
        <div>
          <img src="/images/artist.jpg" className="rounded shadow-soft" alt="artist"/>
        </div>
        <div>
          <p className="text-warmgray">[Artist story goes here — talk about training, craft, philosophy, inspiration]</p>
          <h3 className="font-semibold mt-6">Studio & Process</h3>
          <p className="text-warmgray mt-2">Short description of the process — consultation, previews, creation, delivery.</p>
        </div>
      </div>
    </section>
  )
}
