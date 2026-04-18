import React from 'react'
import { FaInstagram, FaFacebook, FaTwitter, FaYoutube, FaTiktok, FaWhatsapp, FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa'
import { useSite } from '../context/SiteContext'

export default function Footer() {
  const { siteData } = useSite()
  const year = new Date().getFullYear()

  const socials = [
    { icon: FaInstagram, href: siteData.instagram, label:'Instagram' },
    { icon: FaFacebook,  href: siteData.facebook,  label:'Facebook'  },
    { icon: FaTwitter,   href: siteData.twitter,   label:'Twitter'   },
    { icon: FaYoutube,   href: siteData.youtube,   label:'YouTube'   },
    { icon: FaTiktok,    href: siteData.tiktok,    label:'TikTok'    },
  ]

  return (
    <footer className="bg-black-soft border-t border-gold/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">👑</span>
              <div>
                <div className="font-display font-bold text-xl text-cream">{siteData.name}</div>
                <div className="text-[10px] text-gold/60 tracking-[0.2em] uppercase">The Best Barber's</div>
              </div>
            </div>
            <p className="text-cream/50 text-sm leading-relaxed mb-6">{siteData.description}</p>
            <div className="flex gap-4">
              {socials.map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 border border-gold/20 flex items-center justify-center text-cream/40 hover:text-gold hover:border-gold transition-all rounded-sm">
                  <s.icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display text-sm font-semibold text-gold tracking-widest uppercase mb-6">Plataforma</h4>
            {['Características','Planes & Precios','Integraciones','Actualizaciones','API Docs','Status'].map(l => (
              <div key={l} className="mb-3">
                <a href="#" className="text-cream/50 text-sm hover:text-gold transition-colors">{l}</a>
              </div>
            ))}
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-gold tracking-widest uppercase mb-6">Empresa</h4>
            {['Nosotros','Blog','Casos de éxito','Partners','Trabaja con nosotros','Legal & Privacidad'].map(l => (
              <div key={l} className="mb-3">
                <a href="#" className="text-cream/50 text-sm hover:text-gold transition-colors">{l}</a>
              </div>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-sm font-semibold text-gold tracking-widest uppercase mb-6">Contacto</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-gold mt-1 shrink-0" size={13} />
                <span className="text-cream/50 text-sm">{siteData.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <FaPhone className="text-gold shrink-0" size={13} />
                <a href={`tel:${siteData.phone}`} className="text-cream/50 text-sm hover:text-gold transition-colors">{siteData.phone}</a>
              </div>
              <div className="flex items-center gap-3">
                <FaEnvelope className="text-gold shrink-0" size={13} />
                <a href={`mailto:${siteData.email}`} className="text-cream/50 text-sm hover:text-gold transition-colors">{siteData.email}</a>
              </div>
              <a href={`https://wa.me/${siteData.whatsapp}`} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 mt-4 btn-outline-gold text-xs py-2 px-4 w-fit">
                <FaWhatsapp size={14} /> WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gold/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-cream/30 text-xs tracking-widest">
            © {year} {siteData.name}. All rights reserved. — Buenos Aires, Argentina
          </p>
          <div className="flex gap-6">
            {['Términos','Privacidad','Cookies'].map(t => (
              <a key={t} href="#" className="text-cream/30 text-xs hover:text-gold transition-colors">{t}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
