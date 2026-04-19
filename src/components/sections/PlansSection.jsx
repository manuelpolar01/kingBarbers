import React from 'react'
import { FaCheck } from 'react-icons/fa'
import SectionWrapper from '../SectionWrapper'
import { useSite } from '../../context/SiteContext'
import { useLang } from '../../context/LangContext'

export default function PlansSection() {
  const { siteData } = useSite()
  const { t } = useLang()
  const p = t.plans
  const plans = siteData.plans || []

  return (
    <SectionWrapper id="planes" className="py-28 bg-black-soft">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-gold text-xs tracking-[0.4em] uppercase font-body font-medium">
            {p.label}
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-cream mt-3 mb-4">
            {p.title}
          </h2>
          <div className="section-divider" />
        </div>

        <div className={`grid gap-8 max-w-5xl mx-auto
          ${plans.length === 1 ? 'grid-cols-1 max-w-sm' : ''}
          ${plans.length === 2 ? 'grid-cols-1 md:grid-cols-2' : ''}
          ${plans.length >= 3 ? 'grid-cols-1 md:grid-cols-3' : ''}`}>
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative px-8 py-8 border transition-all duration-300
                ${plan.highlight
                  ? 'bg-gold/5 border-gold shadow-[0_0_60px_rgba(201,168,76,0.15)] scale-105'
                  : 'bg-black-card border-white/5 hover:border-gold/30'}`}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gold text-black text-[10px] tracking-[0.2em] uppercase font-bold px-4 py-1.5 whitespace-nowrap">
                  {p.popular}
                </div>
              )}

              <div className="mb-6">
                <h3 className="font-display text-xl font-bold text-cream mb-1">{plan.name}</h3>
                <p className="text-cream/40 text-sm">{plan.desc}</p>
              </div>

              <div className="flex items-end gap-1 mb-8">
                <span className={`font-display text-5xl font-black ${plan.highlight ? 'text-gold' : 'text-cream'}`}>
                  {plan.price}
                </span>
                {plan.period && (
                  <span className="text-cream/40 text-sm mb-2">{plan.period}</span>
                )}
              </div>

              <ul className="space-y-3 mb-8">
                {(plan.features || []).map((f, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-cream/70">
                    <FaCheck className="text-gold shrink-0" size={11} />
                    {f}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' })}
                className={`w-full py-3 text-xs tracking-widest uppercase font-semibold transition-all
                  ${plan.highlight ? 'btn-gold' : 'btn-outline-gold'}`}
              >
                {p.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}