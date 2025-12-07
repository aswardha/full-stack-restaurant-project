import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'

export default function MenuDetail(){
  const { id } = useParams()
  const [item, setItem] = useState(null)
  useEffect(()=>{ axios.get('/api/menu/'+id).then(r=>setItem(r.data)).catch(()=>{}) }, [id])
  if(!item) return <div>Loading...</div>
  return (
    <section>
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <img src={item.image} alt={item.name} className="rounded shadow"/>
        </div>
        <div>
          <h2 className="text-2xl font-bold">{item.name}</h2>
          <p className="text-amber-600 mt-2">{item.price}</p>
          <p className="mt-4">{item.description}</p>
          <div className="mt-6">
            <button className="px-4 py-2 bg-red-600 text-white rounded">Order Now</button>
          </div>
        </div>
      </div>
    </section>
  )
}
