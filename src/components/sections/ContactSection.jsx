import React, { useState, useRef, useEffect } from 'react'
import emailjs from 'emailjs-com'
import toast from 'react-hot-toast'
import {
  FaWhatsapp, FaInstagram, FaEnvelope, FaPhone,
  FaMapMarkerAlt, FaSpinner, FaChevronDown, FaSearch,
} from 'react-icons/fa'
import SectionWrapper from '../SectionWrapper'
import { useSite } from '../../context/SiteContext'
import { EMAILJS_CONFIG } from '../../emailjs'

const PHONE_PREFIXES = [
  { code: '+39',  flag: '🇮🇹', country: 'Italia'           },
  { code: '+34',  flag: '🇪🇸', country: 'España'           },
  { code: '+54',  flag: '🇦🇷', country: 'Argentina'        },
  { code: '+55',  flag: '🇧🇷', country: 'Brasil'           },
  { code: '+52',  flag: '🇲🇽', country: 'México'           },
  { code: '+57',  flag: '🇨🇴', country: 'Colombia'         },
  { code: '+56',  flag: '🇨🇱', country: 'Chile'            },
  { code: '+51',  flag: '🇵🇪', country: 'Perú'             },
  { code: '+58',  flag: '🇻🇪', country: 'Venezuela'        },
  { code: '+598', flag: '🇺🇾', country: 'Uruguay'          },
  { code: '+595', flag: '🇵🇾', country: 'Paraguay'         },
  { code: '+591', flag: '🇧🇴', country: 'Bolivia'          },
  { code: '+593', flag: '🇪🇨', country: 'Ecuador'          },
  { code: '+506', flag: '🇨🇷', country: 'Costa Rica'       },
  { code: '+502', flag: '🇬🇹', country: 'Guatemala'        },
  { code: '+504', flag: '🇭🇳', country: 'Honduras'         },
  { code: '+505', flag: '🇳🇮', country: 'Nicaragua'        },
  { code: '+507', flag: '🇵🇦', country: 'Panamá'           },
  { code: '+503', flag: '🇸🇻', country: 'El Salvador'      },
  { code: '+53',  flag: '🇨🇺', country: 'Cuba'             },
  { code: '+509', flag: '🇭🇹', country: 'Haití'            },
  { code: '+1787',flag: '🇵🇷', country: 'Puerto Rico'      },
  { code: '+1809',flag: '🇩🇴', country: 'Rep. Dominicana'  },
  { code: '+33',  flag: '🇫🇷', country: 'Francia'          },
  { code: '+49',  flag: '🇩🇪', country: 'Alemania'         },
  { code: '+44',  flag: '🇬🇧', country: 'Reino Unido'      },
  { code: '+351', flag: '🇵🇹', country: 'Portugal'         },
  { code: '+31',  flag: '🇳🇱', country: 'Países Bajos'     },
  { code: '+32',  flag: '🇧🇪', country: 'Bélgica'          },
  { code: '+41',  flag: '🇨🇭', country: 'Suiza'            },
  { code: '+43',  flag: '🇦🇹', country: 'Austria'          },
  { code: '+30',  flag: '🇬🇷', country: 'Grecia'           },
  { code: '+48',  flag: '🇵🇱', country: 'Polonia'          },
  { code: '+40',  flag: '🇷🇴', country: 'Rumanía'          },
  { code: '+359', flag: '🇧🇬', country: 'Bulgaria'         },
  { code: '+420', flag: '🇨🇿', country: 'Rep. Checa'       },
  { code: '+36',  flag: '🇭🇺', country: 'Hungría'          },
  { code: '+46',  flag: '🇸🇪', country: 'Suecia'           },
  { code: '+47',  flag: '🇳🇴', country: 'Noruega'          },
  { code: '+45',  flag: '🇩🇰', country: 'Dinamarca'        },
  { code: '+358', flag: '🇫🇮', country: 'Finlandia'        },
  { code: '+353', flag: '🇮🇪', country: 'Irlanda'          },
  { code: '+352', flag: '🇱🇺', country: 'Luxemburgo'       },
  { code: '+356', flag: '🇲🇹', country: 'Malta'            },
  { code: '+357', flag: '🇨🇾', country: 'Chipre'           },
  { code: '+385', flag: '🇭🇷', country: 'Croacia'          },
  { code: '+386', flag: '🇸🇮', country: 'Eslovenia'        },
  { code: '+421', flag: '🇸🇰', country: 'Eslovaquia'       },
  { code: '+372', flag: '🇪🇪', country: 'Estonia'          },
  { code: '+371', flag: '🇱🇻', country: 'Letonia'          },
  { code: '+370', flag: '🇱🇹', country: 'Lituania'         },
  { code: '+381', flag: '🇷🇸', country: 'Serbia'           },
  { code: '+387', flag: '🇧🇦', country: 'Bosnia'           },
  { code: '+382', flag: '🇲🇪', country: 'Montenegro'       },
  { code: '+355', flag: '🇦🇱', country: 'Albania'          },
  { code: '+380', flag: '🇺🇦', country: 'Ucrania'          },
  { code: '+7',   flag: '🇷🇺', country: 'Rusia'            },
  { code: '+376', flag: '🇦🇩', country: 'Andorra'          },
  { code: '+354', flag: '🇮🇸', country: 'Islandia'         },
  { code: '+1',   flag: '🇺🇸', country: 'Estados Unidos'   },
  { code: '+1',   flag: '🇨🇦', country: 'Canadá'           },
  { code: '+971', flag: '🇦🇪', country: 'Emiratos Árabes'  },
]

const INTEREST_OPTIONS = [
  { value: 'starter',      label: 'Plan Starter — $29/mes'     },
  { value: 'pro',          label: 'Plan Pro — $79/mes'         },
  { value: 'enterprise',   label: 'Plan Enterprise — A medida' },
  { value: 'independiente',label: 'Proyecto independiente'     },
  { value: 'demo',         label: 'Solo quiero ver una demo'   },
  { value: 'info',         label: 'Más información'            },
  { value: 'otro',         label: 'Otro'                       },
]

// ─── Selector de prefijo compacto con búsqueda ──────────────────
function PhonePrefix({ value, onChange }) {
  const [open,   setOpen]   = useState(false)
  const [query,  setQuery]  = useState('')
  const wrapRef  = useRef(null)
  const inputRef = useRef(null)

  const selected = PHONE_PREFIXES.find(p => p.code === value) || PHONE_PREFIXES[0]

  const filtered = query.trim()
    ? PHONE_PREFIXES.filter(p =>
        p.country.toLowerCase().includes(query.toLowerCase()) ||
        p.code.includes(query)
      )
    : PHONE_PREFIXES

  // Cierra al hacer click fuera
  useEffect(() => {
    const handler = e => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false)
        setQuery('')
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  // Foco en el input de búsqueda al abrir
  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50)
  }, [open])

  const select = (code) => {
    onChange(code)
    setOpen(false)
    setQuery('')
  }

  return (
    <div ref={wrapRef} className="relative shrink-0">
      {/* Botón trigger — compacto en móvil */}
      <button
        type="button"
        onClick={() => setOpen(p => !p)}
        className="flex items-center gap-1.5 px-3 py-3 h-full border border-[#2A2A2A] bg-[#1A1A1A] text-cream/80 hover:border-gold/40 transition-colors min-w-0"
        style={{ borderRadius: '2px' }}
      >
        <span className="text-lg leading-none">{selected.flag}</span>
        <span className="text-sm font-mono hidden sm:inline">{selected.code}</span>
        <FaChevronDown
          size={9}
          className={`text-cream/30 transition-transform shrink-0 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute top-full left-0 z-50 mt-1 w-72 bg-[#1A1A1A] border border-[#2A2A2A] shadow-2xl"
          style={{ borderRadius: '2px' }}>

          {/* Búsqueda */}
          <div className="flex items-center gap-2 px-3 py-2.5 border-b border-white/5">
            <FaSearch size={11} className="text-cream/30 shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Buscar país o código..."
              className="flex-1 bg-transparent border-none outline-none text-sm text-cream placeholder-cream/30 p-0"
              style={{ background: 'transparent', border: 'none', boxShadow: 'none' }}
            />
            {query && (
              <button onClick={() => setQuery('')} className="text-cream/30 hover:text-cream transition-colors">
                ×
              </button>
            )}
          </div>

          {/* Lista */}
          <div className="max-h-56 overflow-y-auto">
            {filtered.length === 0 ? (
              <div className="px-4 py-6 text-center text-cream/30 text-sm">
                Sin resultados para "{query}"
              </div>
            ) : (
              filtered.map((p, i) => (
                <button
                  key={`${p.code}-${i}`}
                  type="button"
                  onClick={() => select(p.code)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 text-left text-sm transition-colors
                    ${p.code === value && p.country === selected.country
                      ? 'bg-gold/10 text-gold'
                      : 'text-cream/70 hover:bg-white/5 hover:text-cream'}`}
                >
                  <span className="text-base leading-none w-6 text-center shrink-0">{p.flag}</span>
                  <span className="flex-1 truncate">{p.country}</span>
                  <span className="font-mono text-xs text-cream/40 shrink-0">{p.code}</span>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}

// ─── Componente principal ────────────────────────────────────────
export default function ContactSection() {
  const { siteData } = useSite()
  const formRef = useRef(null)
  const [sending, setSending] = useState(false)
  const [form, setForm] = useState({
    from_name:  '',
    from_email: '',
    prefix:     '+39',   // Italia por defecto
    phone_num:  '',
    barbershop: '',
    interest:   '',
    message:    '',
  })
  const [errors, setErrors] = useState({})

  const handleChange = e => {
    const { name, value } = e.target
    setForm(p => ({ ...p, [name]: value }))
    if (errors[name]) setErrors(p => ({ ...p, [name]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.from_name.trim())  e.from_name  = 'El nombre es requerido'
    if (!form.from_email.trim()) e.from_email = 'El email es requerido'
    else if (!form.from_email.includes('@')) e.from_email = 'Email inválido'
    if (!form.phone_num.trim())  e.phone_num  = 'El teléfono es obligatorio'
    if (!form.interest)          e.interest   = 'Selecciona una opción'
    if (!form.message.trim())    e.message    = 'El mensaje es requerido'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async e => {
    e.preventDefault()
    if (!validate()) return
    setSending(true)

    const interestLabel = INTEREST_OPTIONS.find(o => o.value === form.interest)?.label || form.interest
    const payload = {
      ...form,
      phone:    `${form.prefix} ${form.phone_num}`,
      interest: interestLabel,
      reply_to: form.from_email,
    }

    try {
      await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        payload,
        EMAILJS_CONFIG.PUBLIC_KEY,
      )
      toast.success('¡Consulta enviada! Te contactaremos pronto.')
      setForm({ from_name:'', from_email:'', prefix:'+39', phone_num:'', barbershop:'', interest:'', message:'' })
    } catch (err) {
      console.error(err)
      toast.error('Error al enviar. Intenta por WhatsApp.')
    } finally {
      setSending(false)
    }
  }

  return (
    <SectionWrapper id="contacto" className="py-28 bg-black-soft">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <span className="text-gold text-xs tracking-[0.4em] uppercase font-body font-medium">Contacto</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-cream mt-3 mb-4">
            ¿Listo para crecer?
          </h2>
          <div className="section-divider" />
          <p className="text-cream/50 max-w-lg mx-auto">
            Cuéntanos sobre tu barbería y te mostraremos cómo King Barber's puede transformar tu negocio.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 max-w-6xl mx-auto">

          {/* Info lateral */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h3 className="font-display text-2xl font-bold text-cream mb-6">Información de contacto</h3>
              <div className="space-y-5">
                {[
                  { icon: FaMapMarkerAlt, text: siteData.address },
                  { icon: FaPhone,        text: siteData.phone,  href: `tel:${siteData.phone}`    },
                  { icon: FaEnvelope,     text: siteData.email,  href: `mailto:${siteData.email}` },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-9 h-9 bg-gold/10 flex items-center justify-center shrink-0">
                      <item.icon className="text-gold" size={13} />
                    </div>
                    {item.href
                      ? <a href={item.href} className="text-cream/60 text-sm hover:text-gold transition-colors leading-relaxed">{item.text}</a>
                      : <span className="text-cream/60 text-sm leading-relaxed">{item.text}</span>
                    }
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs tracking-[0.3em] uppercase text-gold/60 mb-4">Redes sociales</h4>
              <div className="flex gap-4">
                <a href={siteData.whatsapp ? `https://wa.me/${siteData.whatsapp}` : '#'}
                  target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 text-cream/50 hover:text-gold text-sm transition-colors">
                  <FaWhatsapp size={16} /> WhatsApp
                </a>
                <a href={siteData.instagram} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 text-cream/50 hover:text-gold text-sm transition-colors">
                  <FaInstagram size={16} /> Instagram
                </a>
              </div>
            </div>

            <div className="border border-gold/10 p-6 bg-black-card">
              <h4 className="text-gold text-xs tracking-[0.3em] uppercase mb-4">Al contactarnos recibirás</h4>
              <ul className="space-y-3">
                {[
                  'Demo personalizada de la plataforma',
                  'Asesoría gratuita de 30 minutos',
                  'Propuesta adaptada a tu negocio',
                  'Respuesta en menos de 24 horas',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-cream/50 text-sm">
                    <span className="w-1.5 h-1.5 bg-gold rounded-full shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Formulario */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-3 bg-black-card border border-white/5 p-8 space-y-6"
          >
            {/* Nombre + Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs tracking-[0.2em] uppercase text-cream/50 mb-2">
                  Nombre completo <span className="text-gold">*</span>
                </label>
                <input type="text" name="from_name" value={form.from_name}
                  onChange={handleChange} placeholder="Marco Rossi"
                  className="w-full px-4 py-3 text-sm" />
                {errors.from_name && <p className="text-red-400 text-xs mt-1">{errors.from_name}</p>}
              </div>
              <div>
                <label className="block text-xs tracking-[0.2em] uppercase text-cream/50 mb-2">
                  Email <span className="text-gold">*</span>
                </label>
                <input type="email" name="from_email" value={form.from_email}
                  onChange={handleChange} placeholder="marco@barberia.it"
                  className="w-full px-4 py-3 text-sm" />
                {errors.from_email && <p className="text-red-400 text-xs mt-1">{errors.from_email}</p>}
              </div>
            </div>

            {/* ── Teléfono con selector compacto ── */}
            <div>
              <label className="block text-xs tracking-[0.2em] uppercase text-cream/50 mb-2">
                Teléfono <span className="text-gold">*</span>
              </label>
              <div className="flex gap-0">
                <PhonePrefix
                  value={form.prefix}
                  onChange={v => setForm(p => ({ ...p, prefix: v }))}
                />
                <input
                  type="tel"
                  name="phone_num"
                  value={form.phone_num}
                  onChange={handleChange}
                  placeholder="320 123 4567"
                  className="flex-1 px-4 py-3 text-sm"
                  style={{ borderRadius: '0 2px 2px 0', borderLeft: 'none' }}
                />
              </div>
              {errors.phone_num && <p className="text-red-400 text-xs mt-1">{errors.phone_num}</p>}
            </div>

            {/* Barbería */}
            <div>
              <label className="block text-xs tracking-[0.2em] uppercase text-cream/50 mb-2">
                Nombre de tu barbería
              </label>
              <input type="text" name="barbershop" value={form.barbershop}
                onChange={handleChange} placeholder="Barbiere dal 1990 (opcional)"
                className="w-full px-4 py-3 text-sm" />
            </div>

            {/* ── Selector de interés ── */}
            <div>
              <label className="block text-xs tracking-[0.2em] uppercase text-cream/50 mb-3">
                ¿Qué estás buscando? <span className="text-gold">*</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {INTEREST_OPTIONS.map(opt => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      setForm(p => ({ ...p, interest: opt.value }))
                      if (errors.interest) setErrors(p => ({ ...p, interest: '' }))
                    }}
                    className={`text-left px-4 py-3 text-xs border transition-all
                      ${form.interest === opt.value
                        ? 'border-gold bg-gold/10 text-gold'
                        : 'border-white/5 bg-black text-cream/50 hover:border-gold/30 hover:text-cream/80'}`}
                  >
                    {form.interest === opt.value && <span className="mr-1.5">✓</span>}
                    {opt.label}
                  </button>
                ))}
              </div>
              {errors.interest && <p className="text-red-400 text-xs mt-2">{errors.interest}</p>}
            </div>

            {/* Mensaje */}
            <div>
              <label className="block text-xs tracking-[0.2em] uppercase text-cream/50 mb-2">
                Mensaje <span className="text-gold">*</span>
              </label>
              <textarea name="message" value={form.message} onChange={handleChange}
                rows={4} placeholder="Cuéntanos sobre tu barbería y lo que necesitas..."
                className="w-full px-4 py-3 text-sm resize-none" />
              {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
            </div>

            <button type="submit" disabled={sending}
              className="btn-gold w-full flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed">
              {sending
                ? <><FaSpinner className="animate-spin" size={14} /> Enviando...</>
                : 'Enviar consulta'}
            </button>

            <p className="text-cream/30 text-xs text-center">
              Al enviar este formulario aceptás nuestra política de privacidad.
            </p>
          </form>
        </div>
      </div>
    </SectionWrapper>
  )
}