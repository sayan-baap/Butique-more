import React, {useState} from 'react'
import { submitOrder } from '../api/orders'

export default function OrderForm(){
  const [loading,setLoading] = useState(false)
  const [success,setSuccess] = useState(null)
  const [error,setError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    const form = new FormData(e.target)
    try {
      const data = await submitOrder(form)
      setSuccess('Order submitted successfully. We will contact you soon.')
      e.target.reset()
    } catch(err){
      setError(err.message || 'Submit failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-offwhite p-6 rounded-lg border">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input name="name" required placeholder="Your name" className="input"/>
        <input name="email" type="email" required placeholder="Email" className="input"/>
        <input name="phone" placeholder="Phone" className="input"/>
        <select name="item" className="input">
          <option value="Saree">Hand-Painted Saree</option>
          <option value="Kurti">Kurti</option>
          <option value="Punjabi">Punjabi Suit</option>
          <option value="Baby">Baby Dress</option>
          <option value="Portrait">Portrait</option>
        </select>
      </div>

      <textarea name="description" placeholder="Describe your idea" className="input mt-4 h-32"></textarea>

      <label className="block mt-4 text-sm text-warmgray">Upload references (optional)</label>
      <input name="images" type="file" multiple className="mt-2" />

      <div className="mt-6 flex gap-4">
        <button disabled={loading} className="px-6 py-2 border border-brand rounded text-brand">{loading ? 'Sending...' : 'Submit Request'}</button>
        <a href="https://wa.me/91XXXXXXXXXX?text=Hello%20I%20want%20a%20custom%20order" className="px-6 py-2 bg-brand text-white rounded">WhatsApp</a>
      </div>

      {success && <p className="mt-4 text-green-600">{success}</p>}
      {error && <p className="mt-4 text-red-600">{error}</p>}
    </form>
  )
}
