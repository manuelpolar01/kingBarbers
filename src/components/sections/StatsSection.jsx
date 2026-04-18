import React from 'react'
import SectionWrapper from '../SectionWrapper'
import { useSite } from '../../context/SiteContext'

export default function StatsSection() {
  const { siteData } = useSite()

  return (
    <SectionWrapper id="stats" className="bg-black-soft border-y border-gold/10 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {siteData.stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="font-display text-4xl md:text-5xl font-black gold-gradient mb-2">
                {stat.value}
              </div>
              <div className="text-cream/40 text-xs tracking-[0.2em] uppercase font-body">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
