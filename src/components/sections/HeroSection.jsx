import React, { useEffect, useState } from 'react'
import { FaArrowDown, FaPlay, FaWhatsapp } from 'react-icons/fa'
import { useSite } from '../../context/SiteContext'
import { useLang } from '../../context/LangContext'

export default function HeroSection() {
  const { siteData } = useSite()
  const { t } = useLang()
  const [loaded, setLoaded] = useState(false)
  const [slide,  setSlide]  = useState(0)

  const slides = [siteData.heroImage, siteData.heroImage2]

  useEffect(() => {
    setLoaded(true)
    const timer = setInterval(() => setSlide(p => (p + 1) % slides.length), 6000)
    return () => clearInterval(timer)
  }, [slides.length])

  const scrollNext = () => {
    document.querySelector('#stats')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div id="hero" className="relative h-screen min-h-[700px] overflow-hidden">
      {/* Background slides */}
      {slides.map((src, i) => (
        <div key={i}
          className={`absolute inset-0 transition-opacity duration-2000 ${slide === i ? 'opacity-100' : 'opacity-0'}`}
          style={{
            backgroundImage: `url(${src})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'brightness(0.35)',
            transform: slide === i ? 'scale(1.03)' : 'scale(1)',
            transition: 'opacity 2s ease, transform 8s ease',
          }}
        />
      ))}

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />

      {/* Decorative lines */}
      <div className="absolute top-0 left-1/3 w-px h-full bg-gold/5" />
      <div className="absolute top-0 left-2/3 w-px h-full bg-gold/5" />

      {/* Content */}
      <div className={`relative z-10 h-full flex flex-col justify-center px-6 max-w-7xl mx-auto
        transition-all duration-1000 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
        
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 border border-gold/30 px-4 py-2 mb-8 bg-gold/5 backdrop-blur-sm">
            <span className="text-gold text-xs tracking-[0.3em] uppercase font-body font-medium">
              {t.hero.badge}
            </span>
            <div className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
          </div>

          {/* Title */}
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-black text-cream leading-[0.95] mb-6"
            style={{ animationDelay: '0.2s', animation: loaded ? 'fadeUp 0.8s 0.2s forwards' : 'none', opacity: loaded ? 1 : 0 }}>
            {siteData.name}
          </h1>

          <div className="section-divider !mx-0 !mb-6 w-24 h-px bg-gradient-to-r from-gold to-transparent" />

          <p className="font-accent italic text-2xl md:text-3xl text-gold/80 mb-4">
            "{siteData.tagline}"
          </p>

          <p className="font-body text-cream/60 text-lg max-w-xl leading-relaxed mb-10">
            {siteData.description}
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-gold flex items-center gap-2">
              {t.hero.cta1}
            </button>
            <a href={`https://wa.me/${siteData.whatsapp}`} target="_blank" rel="noopener noreferrer"
              className="btn-outline-gold flex items-center gap-2">
              <FaWhatsapp size={14} /> {t.hero.cta2}
            </a>
            <button
              onClick={() => document.querySelector('#planes')?.scrollIntoView({ behavior: 'smooth' })}
              className="flex items-center gap-2 text-cream/50 hover:text-gold transition-colors text-sm tracking-widest uppercase">
              <FaPlay size={10} /> {t.hero.cta3}
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button onClick={scrollNext}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-cream/30 hover:text-gold transition-colors animate-bounce">
        <span className="text-[10px] tracking-[0.3em] uppercase">{t.hero.scroll}</span>
        <FaArrowDown size={12} />
      </button>

      {/* Slide dots */}
      <div className="absolute bottom-8 right-8 flex gap-2">
        {slides.map((_, i) => (
          <button key={i} onClick={() => setSlide(i)}
            className={`w-6 h-0.5 transition-all ${slide === i ? 'bg-gold' : 'bg-white/20'}`} />
        ))}
      </div>
    </div>
  )
}