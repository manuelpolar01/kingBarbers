import React from 'react'
import { FaGlobe, FaAward, FaUsers } from 'react-icons/fa'
import SectionWrapper from '../SectionWrapper'
import { useSite } from '../../context/SiteContext'

export default function AboutSection() {
  const { siteData } = useSite()

  return (
    <SectionWrapper id="nosotros" className="py-28 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="absolute -inset-4 bg-gradient-to-br from-gold/20 to-transparent blur-2xl" />
            <div className="relative border border-gold/20 overflow-hidden">
              <img src={siteData.aboutImage} alt="Nosotros" className="w-full h-[500px] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              {/* Badge */}
              <div className="absolute bottom-6 left-6 bg-black/80 backdrop-blur-sm border border-gold/30 px-5 py-3">
                <div className="font-display text-2xl font-black text-gold">Desde 2019</div>
                <div className="text-cream/60 text-xs tracking-widest uppercase">Buenos Aires</div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <span className="text-gold text-xs tracking-[0.4em] uppercase font-body font-medium">Nuestra historia</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-cream mt-3 mb-6">
              Nacidos en Buenos Aires,<br />
              <span className="gold-gradient">crecemos en el mundo</span>
            </h2>
            <div className="w-16 h-px bg-gold mb-8" />
            <p className="text-cream/60 leading-relaxed mb-8 text-lg">{siteData.aboutText}</p>

            <div className="grid grid-cols-3 gap-6 mb-10">
              {[
                { icon: FaGlobe,  label:'Presencia global'    },
                { icon: FaAward,  label:'Calidad certificada' },
                { icon: FaUsers,  label:'Equipo dedicado'     },
              ].map(item => (
                <div key={item.label} className="text-center p-4 border border-white/5 bg-black-card">
                  <item.icon className="text-gold mx-auto mb-2" size={20} />
                  <div className="text-cream/50 text-xs">{item.label}</div>
                </div>
              ))}
            </div>

            <button
              onClick={() => document.querySelector('#contacto')?.scrollIntoView({ behavior:'smooth' })}
              className="btn-gold">
              Trabajar con nosotros
            </button>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
