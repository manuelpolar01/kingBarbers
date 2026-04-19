import React, { useState, useEffect, useRef } from 'react'
import { FaBars, FaTimes, FaChevronDown, FaCheck } from 'react-icons/fa'
import { useSite } from '../context/SiteContext'
import { useLang, LANG_META } from '../context/LangContext'

const NAV_LINKS = (t) => [
  { label: t.nav.inicio,      href: '#hero'        },
  { label: t.nav.servicios,   href: '#servicios'   },
  { label: t.nav.planes,      href: '#planes'      },
  { label: t.nav.nosotros,    href: '#nosotros'    },
  { label: t.nav.galeria,     href: '#galeria'     },
  { label: t.nav.testimonios, href: '#testimonios' },
  { label: t.nav.contacto,    href: '#contacto'    },
]

// ─── Language dropdown ───────────────────────────────────────────
function LangDropdown({ isMobile = false }) {
  const { lang, t, switchLang } = useLang()
  const [open, setOpen] = useState(false)
  const wrapRef = useRef(null)

  const current = LANG_META[lang]

  useEffect(() => {
    const handler = e => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const handleSelect = (code) => {
    switchLang(code)
    setOpen(false)
  }

  if (isMobile) {
    return (
      <div className="mb-4 pb-4 border-b border-white/5">
        <p className="text-[10px] tracking-[0.3em] uppercase text-gold/50 mb-3">{t.nav.idioma}</p>
        <div className="grid grid-cols-4 gap-1.5">
          {Object.entries(LANG_META).map(([code, meta]) => (
            <button
              key={code}
              onClick={() => handleSelect(code)}
              className={`flex flex-col items-center gap-1 py-2 px-1 border text-center transition-all
                ${lang === code
                  ? 'border-gold bg-gold/10 text-gold'
                  : 'border-white/5 text-cream/40 hover:border-gold/20 hover:text-cream/70'}`}
            >
              <span className="text-xl leading-none">{meta.flag}</span>
              <span className="text-[9px] tracking-wide leading-none">{meta.nativeName}</span>
            </button>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div ref={wrapRef} className="relative">
      {/* Trigger */}
      <button
        onClick={() => setOpen(p => !p)}
        className={`flex items-center gap-2 px-3 py-2 border transition-all text-xs tracking-[0.1em] uppercase
          ${open
            ? 'border-gold/40 bg-gold/5 text-gold'
            : 'border-white/10 text-cream/50 hover:border-gold/30 hover:text-cream'}`}
        style={{ borderRadius: '2px' }}
      >
        <span className="text-base leading-none">{current.flag}</span>
        <span className="hidden xl:inline font-medium">{t.nav.idioma}</span>
        <FaChevronDown
          size={9}
          className={`text-current/60 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {/* Dropdown panel */}
      {open && (
        <div
          className="absolute top-full right-0 mt-2 w-52 bg-[#111111] border border-gold/20 shadow-[0_20px_60px_rgba(0,0,0,0.8)] z-50 overflow-hidden"
          style={{ borderRadius: '2px' }}
        >
          {/* Header */}
          <div className="px-4 py-3 border-b border-white/5">
            <p className="text-[10px] tracking-[0.3em] uppercase text-gold/50">{t.nav.idioma}</p>
          </div>

          {/* Language list */}
          <div className="py-1">
            {Object.entries(LANG_META).map(([code, meta]) => (
              <button
                key={code}
                onClick={() => handleSelect(code)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-all
                  ${lang === code
                    ? 'bg-gold/10 text-gold'
                    : 'text-cream/60 hover:bg-white/5 hover:text-cream'}`}
              >
                <span className="text-lg leading-none w-6 text-center shrink-0">{meta.flag}</span>
                <span className="flex-1 text-sm">{meta.nativeName}</span>
                {lang === code && (
                  <FaCheck size={10} className="text-gold shrink-0" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

// ─── Navbar principal ────────────────────────────────────────────
export default function Navbar() {
  const { siteData }          = useSite()
  const { t }                 = useLang()
  const [open,     setOpen]   = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active,   setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (href) => {
    setActive(href)
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  const links = NAV_LINKS(t)

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500
      ${scrolled ? 'bg-black/95 backdrop-blur-md border-b border-gold/10 py-3' : 'bg-transparent py-6'}`}>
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

        {/* Desktop nav links */}
        <ul className="hidden lg:flex items-center gap-8">
          {links.map(link => (
            <li key={link.href}>
              <button
                onClick={() => handleNav(link.href)}
                className={`text-xs font-body font-medium tracking-[0.15em] uppercase transition-colors
                  ${active === link.href ? 'text-gold' : 'text-cream/70 hover:text-gold'}`}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Desktop right */}
        <div className="hidden lg:flex items-center gap-3">
          <LangDropdown />
          <button
            onClick={() => handleNav('#contacto')}
            className="btn-gold text-xs py-2 px-5"
          >
            {t.nav.contactar}
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-cream/70 hover:text-gold transition-colors p-2"
        >
          {open ? <FaTimes size={20} /> : <FaBars size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-black-soft border-t border-gold/10 px-6 py-6">
          <LangDropdown isMobile />
          {links.map(link => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              className="block w-full text-left py-3 text-sm text-cream/70 hover:text-gold border-b border-white/5 tracking-widest uppercase transition-colors"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNav('#contacto')}
            className="btn-gold text-xs py-2 px-4 w-full mt-6"
          >
            {t.nav.contactar}
          </button>
        </div>
      )}
    </nav>
  )
}