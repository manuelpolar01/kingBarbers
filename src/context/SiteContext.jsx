import React, { createContext, useContext, useState, useEffect, useRef } from 'react'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { db } from '../firebase'

const SiteContext = createContext(null)

const DEFAULT_SITE = {
  name:        "King Barber's",
  tagline:     "The Best Barber's of the World",
  description: "Conectamos a los mejores barberos del mundo con sus clientes. Plataforma de reservas online para barberías de élite.",
  address:     "Av. Corrientes 1234, piso 3, C1043 Buenos Aires, Argentina",
  phone:       "+54 11 4567-8900",
  whatsapp:    "+5491145678900",
  email:       "info@kingbarbers.com",
  instagram:   "https://instagram.com/kingbarbers",
  facebook:    "https://facebook.com/kingbarbers",
  twitter:     "https://twitter.com/kingbarbers",
  youtube:     "https://youtube.com/@kingbarbers",
  tiktok:      "https://tiktok.com/@kingbarbers",
  heroImage:   "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=1400&q=80",
  heroImage2:  "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1400&q=80",
  aboutImage:  "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=800&q=80",
  aboutText:   "Desde Buenos Aires para el mundo. King Barber's nació con la misión de digitalizar y elevar la experiencia de las barberías de alto nivel. Creemos que un buen corte es un arte, y que cada barbería merece la mejor tecnología para conectar con sus clientes.",
  lang:        'it',
  stats: [
    { label: "Barberías registradas",  value: "1,200+" },
    { label: "Países",                 value: "48"     },
    { label: "Reservas mensuales",     value: "85,000+" },
    { label: "Clientes satisfechos",   value: "99%"    },
  ],
  services: [
    { id:1, title:"Reservas Online 24/7",     desc:"Tus clientes reservan a cualquier hora desde cualquier dispositivo.",            icon:"FaClock"  },
    { id:2, title:"Gestión Multi-sede",        desc:"Administra todas tus sucursales desde un solo panel intuitivo.",                icon:"FaStore"  },
    { id:3, title:"Recordatorios Automáticos", desc:"SMS y emails automáticos para reducir los no-shows hasta un 70%.",             icon:"FaBell"   },
    { id:4, title:"Pagos Integrados",          desc:"Cobra online con tarjeta, transferencia o efectivo. Todo en un lugar.",         icon:"FaCreditCard" },
    { id:5, title:"Catálogo de Servicios",     desc:"Publica tus cortes, precios y barberos con fotos profesionales.",              icon:"FaScissors" },
    { id:6, title:"Reportes & Analytics",      desc:"Conoce tus mejores horas, servicios y barberos con dashboards en tiempo real.",icon:"FaChartBar" },
  ],
  plans: [
    {
      id:1, name:"Starter", price:"$29", period:"/mes",
      desc:"Ideal para barberías independientes que empiezan.",
      features:["1 sede","3 barberos","Reservas ilimitadas","App para clientes","Soporte email"],
      highlight: false,
    },
    {
      id:2, name:"Pro", price:"$79", period:"/mes",
      desc:"Para barberías en crecimiento con múltiples barberos.",
      features:["3 sedes","10 barberos","Pagos online","Reportes avanzados","Recordatorios SMS","Soporte prioritario"],
      highlight: true,
    },
    {
      id:3, name:"Enterprise", price:"A medida", period:"",
      desc:"Para cadenas y franquicias con necesidades especiales.",
      features:["Sedes ilimitadas","Barberos ilimitados","API personalizada","Manager dedicado","SLA garantizado","White-label"],
      highlight: false,
    },
  ],
  testimonials: [
    { id:1, name:"Carlos Mendez",    role:"Dueño, The Crown Barbershop — Madrid",      text:"Desde que usamos King Barber's nuestras reservas aumentaron un 180%. La plataforma es increíblemente fácil de usar.",        avatar:"https://i.pravatar.cc/100?img=11" },
    { id:2, name:"Ahmed Al-Rashid",  role:"Director, Luxury Cuts — Dubai",             text:"Manejamos 6 sedes desde un solo panel. Los clientes adoran poder reservar a las 2 de la madrugada.",                          avatar:"https://i.pravatar.cc/100?img=12" },
    { id:3, name:"Marco Pellegrini", role:"Fundador, Barbiere Italiano — Milan",       text:"Los recordatorios automáticos redujeron nuestros no-shows a casi cero. El ROI fue inmediato desde el primer mes.",             avatar:"https://i.pravatar.cc/100?img=13" },
    { id:4, name:"James Morrison",   role:"CEO, Premium Grooming Co. — London",        text:"La integración de pagos es perfecta. Nuestros barberos cobran más y los clientes quedan más satisfechos.",                   avatar:"https://i.pravatar.cc/100?img=15" },
  ],
  gallery: [
    "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=600&q=80",
    "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=600&q=80",
    "https://images.unsplash.com/photo-1634302086740-a0b2d5af18a4?w=600&q=80",
    "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=600&q=80",
    "https://images.unsplash.com/photo-1493256338651-d82f7acb2b38?w=600&q=80",
    "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600&q=80",
  ],
}

export function SiteProvider({ children }) {
  const [siteData, setSiteData] = useState(DEFAULT_SITE)
  const [loading,  setLoading]  = useState(true)
  // Use a ref to always hold the latest siteData — fixes stale closure in updateSiteData
  const siteDataRef = useRef(siteData)
  useEffect(() => { siteDataRef.current = siteData }, [siteData])

  useEffect(() => {
    const fetchSite = async () => {
      try {
        const ref  = doc(db, 'siteConfig', 'main')
        const snap = await getDoc(ref)
        if (snap.exists()) {
          const data = snap.data()
          setSiteData(prev => ({ ...prev, ...data }))
          siteDataRef.current = { ...DEFAULT_SITE, ...data }
        } else {
          await setDoc(ref, DEFAULT_SITE)
        }
      } catch (e) {
        console.warn('Firebase no configurado aún — usando datos demo.', e.message)
      } finally {
        setLoading(false)
      }
    }
    fetchSite()
  }, [])

  // updateSiteData uses the ref to avoid stale closure
  const updateSiteData = async (updates) => {
    const merged = { ...siteDataRef.current, ...updates }
    setSiteData(merged)
    siteDataRef.current = merged
    try {
      const ref = doc(db, 'siteConfig', 'main')
      await setDoc(ref, merged, { merge: true })
    } catch (e) {
      console.error('Error guardando en Firebase:', e)
      throw e
    }
  }

  return (
    <SiteContext.Provider value={{ siteData, updateSiteData, loading }}>
      {children}
    </SiteContext.Provider>
  )
}

export const useSite = () => useContext(SiteContext)