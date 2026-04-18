import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaBars, FaTimes } from 'react-icons/fa'
import { useSite } from '../context/SiteContext'

const NAV_LINKS = [
  { label:'Inicio',       href:'#hero'       },
  { label:'Servicios',    href:'#servicios'  },
  { label:'Planes',       href:'#planes'     },
  { label:'Nosotros',     href:'#nosotros'   },
  { label:'Galería',      href:'#galeria'    },
  { label:'Testimonios',  href:'#testimonios'},
  { label:'Contacto',     href:'#contacto'   },
]

export default function Navbar() {
  const { siteData } = useSite()
  const [open,       setOpen]       = useState(false)
  const [scrolled,   setScrolled]   = useState(false)
  const [activeLink, setActiveLink] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (href) => {
    setActiveLink(href)
    setOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior:'smooth' })
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-black/95 backdrop-blur-md border-b border-gold/10 py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <button onClick={() => handleNav('#hero')} className="flex items-center gap-3 group">
          <span className="text-2xl">👑</span>
          <div className="leading-tight">
            <div className="font-display font-bold text-lg text-cream tracking-wide group-hover:text-gold transition-colors">
              {siteData.name}
            </div>
            <div className="text-[10px] text-gold/70 tracking-[0.2em] uppercase">The Best Barber's</div>
          </div>
        </button>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map(link => (
            <li key={link.href}>
              <button
                onClick={() => handleNav(link.href)}
                className={`text-xs font-body font-medium tracking-[0.15em] uppercase transition-colors
                  ${activeLink === link.href ? 'text-gold' : 'text-cream/70 hover:text-gold'}`}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <Link to="/admin" className="btn-outline-gold text-xs py-2 px-4">
            Panel Admin
          </Link>
          <button onClick={() => handleNav('#contacto')} className="btn-gold text-xs py-2 px-5">
            Contactar
          </button>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)} className="lg:hidden text-cream/70 hover:text-gold transition-colors p-2">
          {open ? <FaTimes size={20} /> : <FaBars size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-black-soft border-t border-gold/10 px-6 py-6">
          {NAV_LINKS.map(link => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              className="block w-full text-left py-3 text-sm text-cream/70 hover:text-gold border-b border-white/5 tracking-widest uppercase transition-colors"
            >
              {link.label}
            </button>
          ))}
          <div className="flex gap-3 mt-6">
            <Link to="/admin" className="btn-outline-gold text-xs py-2 px-4 flex-1 text-center" onClick={() => setOpen(false)}>Admin</Link>
            <button onClick={() => handleNav('#contacto')} className="btn-gold text-xs py-2 px-4 flex-1">Contactar</button>
          </div>
        </div>
      )}
    </nav>
  )
}
