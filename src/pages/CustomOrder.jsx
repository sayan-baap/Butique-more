import React from 'react'
import OrderForm from '../components/OrderForm'

export default function CustomOrder(){
  return (
    <section className="container py-16">
      <h1 className="font-serif text-4xl">Custom Order</h1>
      <p className="text-warmgray mt-2 max-w-2xl">Tell us what you need — we'll reply within 24–48 hours with design options and pricing.</p>
      <div className="mt-8">
        <OrderForm/>
      </div>
    </section>
  )
}
