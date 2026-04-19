import React, { useState, useEffect } from 'react'
import { FaQuoteLeft, FaStar } from 'react-icons/fa'
import SectionWrapper from '../SectionWrapper'
import { useSite } from '../../context/SiteContext'
import { useLang } from '../../context/LangContext'

export default function TestimonialsSection() {
  const { siteData } = useSite()
  const { t } = useLang()
  const tm = t.testimonials
  const [active, setActive] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setActive(p => (p + 1) % siteData.testimonials.length), 5000)
    return () => clearInterval(timer)
  }, [siteData.testimonials.length])

  return (
    <SectionWrapper id="testimonios" className="py-28 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-gold text-xs tracking-[0.4em] uppercase font-body font-medium">{tm.label}</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-cream mt-3 mb-4">
            {tm.title}
          </h2>
          <div className="section-divider" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {siteData.testimonials.map((item, i) => (
            <div key={item.id}
              onClick={() => setActive(i)}
              className={`p-8 border transition-all duration-300 cursor-pointer
                ${active === i ? 'bg-gold/5 border-gold/40 shadow-[0_0_40px_rgba(201,168,76,0.1)]' : 'bg-black-card border-white/5 hover:border-gold/20'}`}>
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => <FaStar key={j} className="text-gold" size={12} />)}
              </div>
              <FaQuoteLeft className="text-gold/20 mb-4" size={28} />
              <p className="text-cream/70 text-sm leading-relaxed mb-6 italic">"{item.text}"</p>
              <div className="flex items-center gap-3">
                <img src={item.avatar} alt={item.name} className="w-11 h-11 rounded-full object-cover border border-gold/30" />
                <div>
                  <div className="text-cream font-semibold text-sm">{item.name}</div>
                  <div className="text-cream/40 text-xs">{item.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {siteData.testimonials.map((_, i) => (
            <button key={i} onClick={() => setActive(i)}
              className={`transition-all ${active === i ? 'w-8 h-1.5 bg-gold' : 'w-1.5 h-1.5 rounded-full bg-white/20'}`} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}