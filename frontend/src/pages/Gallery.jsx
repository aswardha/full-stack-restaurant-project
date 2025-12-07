import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function Gallery(){
  const [items, setItems] = useState([])
  useEffect(()=>{ axios.get('/api/gallery').then(r=>setItems(r.data)).catch(()=>{}) }, [])
  return (
    <section>
      <h2 className="text-2xl font-bold mb-4">Gallery</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {items.map(i=>(
          <div key={i._id} className="rounded overflow-hidden shadow hover:scale-105 transition transform">
            <img src={i.image} alt={i.title} className="w-full h-40 object-cover"/>
            <div className="p-2 bg-white">
              <h4 className="font-semibold">{i.title}</h4>
              <p className="text-sm text-gray-500">{i.caption}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
