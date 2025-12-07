import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

export default function Menu(){
  const [items, setItems] = useState([])
  useEffect(()=>{ axios.get('/api/menu').then(r=>setItems(r.data)).catch(()=>{}) }, [])
  return (
    <section>
      <h2 className="text-2xl font-bold mb-4">Our Menu</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {items.map(it=>(
          <article key={it._id} className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
            <div className="h-40 bg-gray-100 rounded mb-3 flex items-center justify-center">
              <img src={it.image} alt={it.name} className="max-h-36 object-cover rounded"/>
            </div>
            <h3 className="font-semibold text-lg">{it.name} <span className="text-amber-600 ml-2">{it.price}</span></h3>
            <p className="text-sm text-gray-600">{it.description}</p>
            <div className="mt-3 flex justify-between items-center">
              <Link to={'/menu/'+it._id} className="text-sm text-blue-600">Details →</Link>
              <button className="px-3 py-1 bg-amber-600 text-white rounded">Order</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
