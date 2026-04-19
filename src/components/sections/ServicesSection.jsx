import React from 'react'
import {
  FaClock, FaStore, FaBell, FaCreditCard, FaCut, FaChartBar,
  FaCalendarAlt, FaUsers, FaMobileAlt, FaStar, FaLock, FaChartLine,
} from 'react-icons/fa'
import SectionWrapper from '../SectionWrapper'
import { useSite } from '../../context/SiteContext'
import { useLang } from '../../context/LangContext'

const ICON_MAP = {
  FaClock, FaStore, FaBell, FaCreditCard, FaCut, FaChartBar,
  FaCalendarAlt, FaUsers, FaMobileAlt, FaStar, FaLock, FaChartLine,
  FaScissors: FaCut,
}

export default function ServicesSection() {
  const { siteData } = useSite()
  const { t } = useLang()
  const s = t.services

  return (
    <SectionWrapper id="servicios" className="py-28 bg-black">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-20">
          <span className="text-gold text-xs tracking-[0.4em] uppercase font-body font-medium">
            {s.label}
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-cream mt-3 mb-4">
            {s.title}
          </h2>
          <div className="section-divider" />
          <p className="text-cream/50 max-w-xl mx-auto leading-relaxed">
            {s.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteData.services.map((service, i) => {
            const Icon = ICON_MAP[service.icon] || FaCut
            return (
              <div
                key={service.id}
                className="card-hover bg-black-card border border-white/5 p-8 group cursor-default"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="w-12 h-12 bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
                  <Icon className="text-gold" size={20} />
                </div>
                <h3 className="font-display text-lg font-semibold text-cream mb-3 group-hover:text-gold transition-colors">
                  {service.title}
                </h3>
                <p className="text-cream/50 text-sm leading-relaxed">
                  {service.desc}
                </p>
              </div>
            )
          })}
        </div>

      </div>
    </SectionWrapper>
  )
}