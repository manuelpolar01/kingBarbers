import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-32 pb-20">
      <div className="text-6xl mb-6 animate-float">👑</div>
      <h1 className="font-display text-8xl font-black gold-gradient mb-4">404</h1>
      <p className="text-cream/50 text-lg mb-8">Esta página no existe en el reino.</p>
      <Link to="/" className="btn-gold">Volver al inicio</Link>
    </div>
  )
}
