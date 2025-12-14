import React from 'react'

export default function Contact(){
  return (
    <section className="container py-16">
      <h1 className="font-serif text-4xl">Contact</h1>
      <div className="mt-6 grid md:grid-cols-2 gap-8">
        <div>
          <p className="text-warmgray">Phone: +91-XXXXXXXXXX</p>
          <p className="text-warmgray mt-2">Email: hello@yourbrand.com</p>
          <a href="https://wa.me/91XXXXXXXXXX" className="inline-block mt-4 px-4 py-2 bg-brand text-white rounded">WhatsApp</a>
        </div>

        <div>
          <h4 className="font-semibold">Visit</h4>
          <p className="text-warmgray">Studio address (optional)</p>
        </div>
      </div>
    </section>
  )
}
