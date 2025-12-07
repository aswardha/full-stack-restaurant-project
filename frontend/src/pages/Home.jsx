import React from 'react'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <section className="text-center py-12">
      <h1 className="text-4xl font-extrabold mb-4">Welcome to RestoWorks</h1>
      <p className="mb-6">Crafted meals, warm vibes. See our menu or reserve a table.</p>
      <div className="space-x-3">
        <Link to="/menu" className="px-4 py-2 bg-red-600 text-white rounded-lg">View Menu</Link>
        <Link to="/reservations" className="px-4 py-2 bg-yellow-400 rounded-lg">Reserve</Link>
      </div>
    </section>
  )
}
