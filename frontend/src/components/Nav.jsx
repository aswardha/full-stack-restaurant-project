import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Nav(){
  return (
    <nav className="bg-amber-900 text-white p-4 sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between">
        <div className="text-xl font-bold">Resto<span className="text-yellow-300">Works</span></div>
        <div className="space-x-4">
          <NavLink to="/" end className={({isActive})=> isActive ? 'underline' : ''}>Home</NavLink>
          <NavLink to="/menu" className={({isActive})=> isActive ? 'underline' : ''}>Menu</NavLink>
          <NavLink to="/gallery" className={({isActive})=> isActive ? 'underline' : ''}>Gallery</NavLink>
          <NavLink to="/reservations" className={({isActive})=> isActive ? 'underline' : ''}>Reservations</NavLink>
          <NavLink to="/contact" className={({isActive})=> isActive ? 'underline' : ''}>Contact</NavLink>
        </div>
      </div>
    </nav>
  )
}
