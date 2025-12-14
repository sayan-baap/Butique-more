export async function submitOrder(formData){
  // formData: FormData()
  // By default posts to /api/order — replace with your server endpoint or Next.js API route
  const res = await fetch('/api/order', {
    method: 'POST',
    body: formData
  });

  if(!res.ok) {
    const err = await res.text();
    throw new Error(err || 'Server error');
  }
  return res.json();
}
