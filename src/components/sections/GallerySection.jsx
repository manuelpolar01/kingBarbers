import React, { useState } from 'react'
import { FaTimes, FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import SectionWrapper from '../SectionWrapper'
import { useSite } from '../../context/SiteContext'
import { useLang } from '../../context/LangContext'

export default function GallerySection() {
  const { siteData } = useSite()
  const { t } = useLang()
  const g = t.gallery
  const ui = t.ui
  const [selected, setSelected] = useState(null)

  const next = () => setSelected(i => (i + 1) % siteData.gallery.length)
  const prev = () => setSelected(i => (i - 1 + siteData.gallery.length) % siteData.gallery.length)

  return (
    <SectionWrapper id="galeria" className="py-28 bg-black-soft">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-gold text-xs tracking-[0.4em] uppercase font-body font-medium">{g.label}</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-cream mt-3 mb-4">
            {g.title}
          </h2>
          <div className="section-divider" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {siteData.gallery.map((img, i) => (
            <div key={i}
              className="relative overflow-hidden cursor-pointer group aspect-square"
              onClick={() => setSelected(i)}>
              <img src={img} alt={`Gallery ${i + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="w-10 h-10 border border-gold flex items-center justify-center text-gold text-lg">+</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selected !== null && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <button onClick={e => { e.stopPropagation(); setSelected(null) }}
            aria-label={ui.close}
            className="absolute top-6 right-6 text-cream/50 hover:text-gold transition-colors">
            <FaTimes size={24} />
          </button>
          <button onClick={e => { e.stopPropagation(); prev() }}
            aria-label={ui.prev}
            className="absolute left-6 text-cream/50 hover:text-gold transition-colors">
            <FaChevronLeft size={28} />
          </button>
          <img src={siteData.gallery[selected]} alt="Gallery"
            className="max-h-[85vh] max-w-[90vw] object-contain border border-gold/20"
            onClick={e => e.stopPropagation()} />
          <button onClick={e => { e.stopPropagation(); next() }}
            aria-label={ui.next}
            className="absolute right-6 text-cream/50 hover:text-gold transition-colors">
            <FaChevronRight size={28} />
          </button>
          <div className="absolute bottom-6 text-cream/30 text-sm">{selected + 1} / {siteData.gallery.length}</div>
        </div>
      )}
    </SectionWrapper>
  )
}