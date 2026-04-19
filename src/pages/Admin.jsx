import React, { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth'
import { ref as storageRef, uploadBytesResumable, getDownloadURL } from 'firebase/storage'
import {
  FaSave, FaArrowLeft, FaImage, FaLink, FaInfo, FaChartLine,
  FaCrown, FaEye, FaEyeSlash, FaTag, FaPlus, FaTrash,
  FaCheck, FaUpload, FaSpinner, FaTimes, FaGlobe, FaBars,
} from 'react-icons/fa'
import { auth, storage } from '../firebase'
import { useSite } from '../context/SiteContext'
import { useLang, LANG_META } from '../context/LangContext'

const TABS = [
  { id: 'general', label: 'General',       icon: FaInfo      },
  { id: 'contact', label: 'Contacto',      icon: FaLink      },
  { id: 'social',  label: 'Redes',         icon: FaLink      },
  { id: 'images',  label: 'Imágenes',      icon: FaImage     },
  { id: 'stats',   label: 'Estadísticas',  icon: FaChartLine },
  { id: 'plans',   label: 'Planes',        icon: FaTag       },
  { id: 'lang',    label: 'Idioma',        icon: FaGlobe     },
]

const FIREBASE_ERRORS = {
  'auth/user-not-found':         'No existe una cuenta con este email',
  'auth/wrong-password':         'Contraseña incorrecta',
  'auth/invalid-email':          'Email inválido',
  'auth/too-many-requests':      'Demasiados intentos. Espera unos minutos',
  'auth/invalid-credential':     'Email o contraseña incorrectos',
  'auth/network-request-failed': 'Error de red. Revisa tu conexión',
}

// ─── Login ───────────────────────────────────────────────────────
function LoginScreen() {
  const [email,    setEmail]    = useState('')
  const [pass,     setPass]     = useState('')
  const [showPass, setShowPass] = useState(false)
  const [error,    setError]    = useState('')
  const [loading,  setLoading]  = useState(false)

  const handleSubmit = async e => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await signInWithEmailAndPassword(auth, email, pass)
    } catch (err) {
      setError(FIREBASE_ERRORS[err.code] || `Error: ${err.code}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <div className="text-5xl mb-4">👑</div>
          <h1 className="font-display text-3xl font-bold text-cream">King Barber's</h1>
          <p className="text-gold/60 text-xs tracking-[0.3em] uppercase mt-1">Panel de Administración</p>
        </div>

        <div className="bg-black-card border border-white/5 p-8">
          <h2 className="font-display text-xl font-semibold text-cream mb-6">Iniciar sesión</h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs tracking-[0.2em] uppercase text-cream/50 mb-2">Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="admin@kingbarbers.com" autoComplete="email" required
                className="w-full px-4 py-3 text-sm" />
            </div>
            <div>
              <label className="block text-xs tracking-[0.2em] uppercase text-cream/50 mb-2">Contraseña</label>
              <div className="relative">
                <input type={showPass ? 'text' : 'password'} value={pass}
                  onChange={e => setPass(e.target.value)}
                  placeholder="••••••••" autoComplete="current-password" required
                  className="w-full px-4 py-3 pr-12 text-sm" />
                <button type="button" onClick={() => setShowPass(p => !p)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-cream/30 hover:text-gold transition-colors">
                  {showPass ? <FaEyeSlash size={14} /> : <FaEye size={14} />}
                </button>
              </div>
            </div>
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 px-4 py-3 text-red-400 text-sm">{error}</div>
            )}
            <button type="submit" disabled={loading}
              className="btn-gold w-full flex items-center justify-center gap-2 disabled:opacity-50">
              {loading
                ? <><span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" /> Verificando...</>
                : <><FaCrown size={12} /> Entrar al panel</>}
            </button>
          </form>
          <p className="text-cream/20 text-xs text-center mt-6">Acceso restringido — solo personal autorizado</p>
        </div>

        <div className="text-center mt-6">
          <Link to="/" className="text-cream/30 text-xs hover:text-gold transition-colors tracking-widest uppercase">
            ← Volver al sitio
          </Link>
        </div>
      </div>
    </div>
  )
}

// ─── Input ───────────────────────────────────────────────────────
function InputField({ label, value, onChange, type = 'text', help, placeholder }) {
  return (
    <div>
      <label className="block text-xs tracking-[0.2em] uppercase text-cream/50 mb-2">{label}</label>
      <input type={type} value={value || ''} onChange={e => onChange(e.target.value)}
        placeholder={placeholder} className="w-full px-4 py-3 text-sm" />
      {help && <p className="text-cream/30 text-xs mt-1">{help}</p>}
    </div>
  )
}

// ─── Image uploader ──────────────────────────────────────────────
function ImageUploader({ label, value, onChange, storagePath }) {
  const inputRef               = useRef(null)
  const [progress, setProgress] = useState(null)
  const [dragging, setDragging] = useState(false)

  const uploadFile = file => {
    if (!file?.type.startsWith('image/')) { toast.error('Solo imágenes'); return }
    if (file.size > 5 * 1024 * 1024)     { toast.error('Máx. 5MB'); return }
    const ext  = file.name.split('.').pop()
    const name = `${storagePath}_${Date.now()}.${ext}`
    const sRef = storageRef(storage, `site-images/${name}`)
    const task = uploadBytesResumable(sRef, file)
    task.on('state_changed',
      s => setProgress(Math.round((s.bytesTransferred / s.totalBytes) * 100)),
      () => { toast.error('Error al subir'); setProgress(null) },
      async () => { onChange(await getDownloadURL(task.snapshot.ref)); setProgress(null); toast.success('Imagen subida') }
    )
  }

  return (
    <div>
      <label className="block text-xs tracking-[0.2em] uppercase text-cream/50 mb-2">{label}</label>
      {value && (
        <div className="relative mb-3 group">
          <img src={value} alt={label} className="w-full h-36 object-cover border border-white/5" />
          <button onClick={() => onChange('')}
            className="absolute top-2 right-2 bg-black/80 text-cream/50 hover:text-red-400 p-1.5 opacity-0 group-hover:opacity-100 transition-all">
            <FaTimes size={12} />
          </button>
        </div>
      )}
      <div
        onDragOver={e => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={e => { e.preventDefault(); setDragging(false); uploadFile(e.dataTransfer.files[0]) }}
        onClick={() => inputRef.current?.click()}
        className={`border-2 border-dashed px-4 py-5 text-center cursor-pointer transition-all
          ${dragging ? 'border-gold bg-gold/5' : 'border-white/10 hover:border-gold/40'}`}
      >
        {progress !== null ? (
          <div className="space-y-2">
            <FaSpinner className="text-gold animate-spin mx-auto" size={18} />
            <div className="w-full bg-white/10 h-1">
              <div className="bg-gold h-1 transition-all" style={{ width: `${progress}%` }} />
            </div>
            <p className="text-cream/40 text-xs">{progress}%</p>
          </div>
        ) : (
          <>
            <FaUpload className="text-cream/20 mx-auto mb-2" size={18} />
            <p className="text-cream/40 text-xs">Arrastra o haz clic para subir</p>
            <p className="text-cream/20 text-xs mt-1">JPG, PNG, WEBP — máx. 5MB</p>
          </>
        )}
        <input ref={inputRef} type="file" accept="image/*" onChange={e => uploadFile(e.target.files[0])} className="hidden" />
      </div>
      <input type="url" value={value || ''} onChange={e => onChange(e.target.value)}
        placeholder="O pega una URL..." className="w-full px-3 py-2 text-xs mt-2" />
    </div>
  )
}

// ─── Gallery uploader ────────────────────────────────────────────
function GalleryUploader({ gallery, onChange }) {
  const inputRef                = useRef(null)
  const [uploading, setUploading] = useState(false)

  const uploadMultiple = async files => {
    setUploading(true)
    const urls = []
    for (const file of Array.from(files)) {
      if (!file.type.startsWith('image/') || file.size > 5 * 1024 * 1024) continue
      const ext  = file.name.split('.').pop()
      const name = `gallery_${Date.now()}_${Math.random().toString(36).slice(2)}.${ext}`
      const sRef = storageRef(storage, `site-images/${name}`)
      await new Promise((res, rej) => {
        const task = uploadBytesResumable(sRef, file)
        task.on('state_changed', null, rej, async () => {
          urls.push(await getDownloadURL(task.snapshot.ref)); res()
        })
      })
    }
    onChange([...gallery, ...urls])
    setUploading(false)
    toast.success(`${urls.length} imagen${urls.length > 1 ? 'es' : ''} subida${urls.length > 1 ? 's' : ''}`)
  }

  return (
    <div>
      <label className="block text-xs tracking-[0.2em] uppercase text-cream/50 mb-3">
        Galería ({gallery.length} imágenes)
      </label>
      <div className="grid grid-cols-3 gap-2 mb-3">
        {gallery.map((url, i) => (
          <div key={i} className="relative group aspect-square">
            <img src={url} alt="" className="w-full h-full object-cover border border-white/5" />
            <button onClick={() => onChange(gallery.filter((_, j) => j !== i))}
              className="absolute top-1 right-1 bg-black/80 text-red-400 p-1 opacity-0 group-hover:opacity-100 transition-all">
              <FaTrash size={9} />
            </button>
          </div>
        ))}
        <div onClick={() => inputRef.current?.click()}
          className="aspect-square border-2 border-dashed border-white/10 hover:border-gold/40 flex flex-col items-center justify-center cursor-pointer transition-all">
          {uploading ? <FaSpinner className="text-gold animate-spin" size={18} /> : <FaPlus className="text-cream/20" size={18} />}
        </div>
      </div>
      <input ref={inputRef} type="file" accept="image/*" multiple
        onChange={e => uploadMultiple(e.target.files)} className="hidden" />
      <div className="flex gap-2">
        <input type="url" placeholder="O pega una URL para añadir..."
          className="flex-1 px-3 py-2 text-xs"
          onKeyDown={e => { if (e.key === 'Enter' && e.target.value) { onChange([...gallery, e.target.value]); e.target.value = '' } }} />
        <button type="button" className="btn-outline-gold text-xs py-2 px-3"
          onClick={e => { const i = e.target.previousSibling; if (i.value) { onChange([...gallery, i.value]); i.value = '' } }}>
          + URL
        </button>
      </div>
    </div>
  )
}

// ─── Lang tab ────────────────────────────────────────────────────
function LangTab() {
  const { lang, switchLang } = useLang()

  return (
    <>
      <h2 className="font-display text-xl font-bold text-cream mb-2">Idioma del sitio</h2>
      <p className="text-cream/40 text-sm mb-6">Se guarda automáticamente en Firebase y aplica a todos los visitantes.</p>

      <div className="grid grid-cols-2 gap-3">
        {Object.entries(LANG_META).map(([code, meta]) => (
          <button
            key={code}
            type="button"
            onClick={() => switchLang(code)}
            className={`flex items-center gap-3 p-4 border text-left transition-all
              ${lang === code
                ? 'border-gold bg-gold/5'
                : 'border-white/5 bg-black-card hover:border-gold/30'}`}
          >
            <span className="text-2xl shrink-0 leading-none">{meta.flag}</span>
            <div className="flex-1 min-w-0">
              <p className={`font-display font-bold text-sm ${lang === code ? 'text-gold' : 'text-cream'}`}>
                {meta.nativeName}
              </p>
              <p className="text-cream/30 text-xs mt-0.5 truncate">{code.toUpperCase()}</p>
            </div>
            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0
              ${lang === code ? 'border-gold bg-gold' : 'border-white/20'}`}>
              {lang === code && <FaCheck size={9} className="text-black" />}
            </div>
          </button>
        ))}
      </div>

      <div className="mt-6 p-4 border border-gold/10 bg-black-card">
        <p className="text-xs tracking-[0.2em] uppercase text-gold/60 mb-3">Idioma activo</p>
        <div className="flex items-center gap-3">
          <span className="text-3xl">{LANG_META[lang]?.flag}</span>
          <div>
            <p className="text-cream font-semibold">{LANG_META[lang]?.nativeName}</p>
            <p className="text-cream/40 text-xs mt-0.5">
              {lang === 'ar' ? 'RTL — dirección derecha a izquierda' : 'LTR — dirección izquierda a derecha'}
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

// ─── Plan editor ─────────────────────────────────────────────────
function PlanEditor({ plan, index, onChange, onDelete, total }) {
  const set           = (f, v) => onChange(index, { ...plan, [f]: v })
  const addFeature    = ()     => onChange(index, { ...plan, features: [...(plan.features || []), ''] })
  const updateFeature = (fi, v) => { const u = [...plan.features]; u[fi] = v; onChange(index, { ...plan, features: u }) }
  const removeFeature = fi     => onChange(index, { ...plan, features: plan.features.filter((_, i) => i !== fi) })

  return (
    <div className={`border p-5 mb-4 ${plan.highlight ? 'border-gold/40 bg-gold/5' : 'border-white/5 bg-black-card'}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-gold font-display font-bold">{plan.name || `Plan ${index + 1}`}</span>
          {plan.highlight && <span className="bg-gold text-black text-[9px] tracking-widest uppercase font-bold px-2 py-0.5">Popular</span>}
        </div>
        {total > 1 && (
          <button onClick={() => onDelete(index)} className="text-cream/20 hover:text-red-400 transition-colors p-1">
            <FaTrash size={12} />
          </button>
        )}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
        <InputField label="Nombre"  value={plan.name}   onChange={v => set('name', v)}   placeholder="Pro" />
        <InputField label="Precio"  value={plan.price}  onChange={v => set('price', v)}  placeholder="$79" />
        <InputField label="Período" value={plan.period} onChange={v => set('period', v)} placeholder="/mes" />
        <div>
          <label className="block text-xs tracking-[0.2em] uppercase text-cream/50 mb-2">Descripción</label>
          <input value={plan.desc || ''} onChange={e => set('desc', e.target.value)}
            className="w-full px-4 py-3 text-sm" placeholder="Ideal para barberías en crecimiento" />
        </div>
      </div>
      <div className="flex items-center gap-3 mb-4">
        <button onClick={() => set('highlight', !plan.highlight)}
          className={`w-10 h-5 rounded-full transition-all relative shrink-0 ${plan.highlight ? 'bg-gold' : 'bg-white/10'}`}>
          <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${plan.highlight ? 'left-5' : 'left-0.5'}`} />
        </button>
        <span className="text-cream/50 text-sm">Marcar como "Más Popular"</span>
      </div>
      <div>
        <label className="block text-xs tracking-[0.2em] uppercase text-cream/50 mb-2">Características</label>
        <div className="space-y-2 mb-2">
          {(plan.features || []).map((feat, fi) => (
            <div key={fi} className="flex items-center gap-2">
              <FaCheck className="text-gold shrink-0" size={10} />
              <input value={feat} onChange={e => updateFeature(fi, e.target.value)}
                className="flex-1 px-3 py-2 text-sm" placeholder="Ej: Reservas ilimitadas" />
              <button onClick={() => removeFeature(fi)} className="text-cream/20 hover:text-red-400 p-1 shrink-0">
                <FaTrash size={10} />
              </button>
            </div>
          ))}
        </div>
        <button onClick={addFeature}
          className="flex items-center gap-2 text-gold/60 hover:text-gold text-xs tracking-widest uppercase transition-colors">
          <FaPlus size={10} /> Añadir
        </button>
      </div>
    </div>
  )
}

// ─── Admin principal ─────────────────────────────────────────────
export default function Admin() {
  const { siteData, updateSiteData } = useSite()
  const [user,     setUser]     = useState(null)
  const [checking, setChecking] = useState(true)
  const [tab,      setTab]      = useState('general')
  const [local,    setLocal]    = useState(siteData)
  const [saving,   setSaving]   = useState(false)
  const [sideOpen, setSideOpen] = useState(false)

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, u => { setUser(u); setChecking(false) })
    return () => unsub()
  }, [])

  useEffect(() => { setLocal(siteData) }, [siteData])

  if (checking) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <span className="text-4xl">👑</span>
          <div className="w-6 h-6 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
          <p className="text-cream/30 text-xs tracking-widest uppercase">Verificando...</p>
        </div>
      </div>
    )
  }

  if (!user) return <LoginScreen />

  const set = (field, val) => setLocal(p => ({ ...p, [field]: val }))

  const save = async () => {
    setSaving(true)
    try { await updateSiteData(local); toast.success('Guardado') }
    catch { toast.error('Error al guardar') }
    finally { setSaving(false) }
  }

  const handlePlanChange = (i, p) => { const pl = [...local.plans]; pl[i] = p; set('plans', pl) }
  const handlePlanDelete = i      => set('plans', local.plans.filter((_, j) => j !== i))
  const handlePlanAdd    = ()     => set('plans', [...local.plans, {
    id: Date.now(), name: 'Nuevo Plan', price: '$0', period: '/mes',
    desc: 'Descripción', features: ['Característica 1'], highlight: false,
  }])

  const activeTab = TABS.find(t => t.id === tab)

  return (
    <div className="min-h-screen bg-black flex flex-col">

      {/* ── Top bar ── */}
      <header className="bg-black-soft border-b border-gold/10 px-4 py-3 flex items-center justify-between shrink-0 z-40">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSideOpen(p => !p)}
            className="lg:hidden text-cream/50 hover:text-gold transition-colors p-1 mr-1"
          >
            {sideOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
          </button>
          <Link to="/" className="text-cream/40 hover:text-gold transition-colors hidden sm:block">
            <FaArrowLeft size={14} />
          </Link>
          <div className="min-w-0">
            <div className="font-display font-bold text-cream text-sm sm:text-base leading-tight">
              Panel Admin
            </div>
            <div className="text-cream/30 text-xs tracking-wide truncate max-w-[160px] sm:max-w-xs hidden sm:block">
              {user.email}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => { signOut(auth); toast.success('Sesión cerrada') }}
            className="text-cream/30 hover:text-gold text-xs tracking-widest uppercase transition-colors px-2 py-1.5 hidden sm:block"
          >
            Salir
          </button>
          <button
            onClick={() => { signOut(auth); toast.success('Sesión cerrada') }}
            className="text-cream/30 hover:text-gold transition-colors p-2 sm:hidden"
          >
            <FaTimes size={16} />
          </button>
          <button onClick={save} disabled={saving}
            className="btn-gold flex items-center gap-2 text-xs py-2 px-3 sm:px-5 disabled:opacity-50">
            <FaSave size={12} />
            <span className="hidden sm:inline">{saving ? 'Guardando...' : 'Guardar'}</span>
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden relative">

        {/* ── Overlay móvil ── */}
        {sideOpen && (
          <div
            className="fixed inset-0 bg-black/60 z-30 lg:hidden"
            onClick={() => setSideOpen(false)}
          />
        )}

        {/* ── Sidebar ── */}
        <aside className={`
          fixed lg:relative top-0 left-0 h-full z-40
          w-56 bg-black-soft border-r border-gold/10 p-4 shrink-0
          flex flex-col
          transition-transform duration-300 ease-in-out
          lg:translate-x-0 lg:h-auto lg:top-auto
          ${sideOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
          style={{ paddingTop: sideOpen ? '4.5rem' : undefined }}
        >
          <div className="lg:hidden mb-4 pb-4 border-b border-white/5">
            <div className="flex items-center gap-2">
              <span>👑</span>
              <span className="font-display font-bold text-cream text-sm">King Barber's</span>
            </div>
            <p className="text-cream/30 text-xs mt-1 truncate">{user.email}</p>
          </div>

          <nav className="space-y-1">
            {TABS.map(t => (
              <button
                key={t.id}
                onClick={() => { setTab(t.id); setSideOpen(false) }}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-all
                  ${tab === t.id
                    ? 'bg-gold/10 text-gold border-l-2 border-gold'
                    : 'text-cream/50 hover:text-cream hover:bg-white/5 border-l-2 border-transparent'}`}
              >
                <t.icon size={13} /> {t.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* ── Contenido principal ── */}
        <main className="flex-1 overflow-y-auto">
          <div className="lg:hidden px-4 py-3 border-b border-white/5 bg-black-soft flex items-center gap-2">
            {activeTab && <activeTab.icon size={13} className="text-gold" />}
            <span className="text-cream text-sm font-medium">{activeTab?.label}</span>
          </div>

          <div className="p-4 sm:p-8">
            <div className="max-w-2xl mx-auto space-y-6">

              {tab === 'general' && <>
                <h2 className="font-display text-xl font-bold text-cream mb-6">Información General</h2>
                <InputField label="Nombre del sitio" value={local.name}        onChange={v => set('name', v)} />
                <InputField label="Tagline"           value={local.tagline}     onChange={v => set('tagline', v)} />
                <div>
                  <label className="block text-xs tracking-[0.2em] uppercase text-cream/50 mb-2">Descripción</label>
                  <textarea value={local.description || ''} onChange={e => set('description', e.target.value)}
                    rows={4} className="w-full px-4 py-3 text-sm resize-none" />
                </div>
                <div>
                  <label className="block text-xs tracking-[0.2em] uppercase text-cream/50 mb-2">Texto "Sobre Nosotros"</label>
                  <textarea value={local.aboutText || ''} onChange={e => set('aboutText', e.target.value)}
                    rows={5} className="w-full px-4 py-3 text-sm resize-none" />
                </div>
              </>}

              {tab === 'contact' && <>
                <h2 className="font-display text-xl font-bold text-cream mb-6">Datos de Contacto</h2>
                <InputField label="Dirección" value={local.address}  onChange={v => set('address', v)} />
                <InputField label="Teléfono"  value={local.phone}    onChange={v => set('phone', v)} />
                <InputField label="WhatsApp"  value={local.whatsapp} onChange={v => set('whatsapp', v)}
                  help="Sin + y con código de país. Ej: 393317227085" />
                <InputField label="Email" value={local.email} onChange={v => set('email', v)} type="email" />
              </>}

              {tab === 'social' && <>
                <h2 className="font-display text-xl font-bold text-cream mb-6">Redes Sociales</h2>
                {['instagram', 'facebook', 'twitter', 'youtube', 'tiktok'].map(n => (
                  <InputField key={n} label={n.charAt(0).toUpperCase() + n.slice(1)}
                    value={local[n]} onChange={v => set(n, v)}
                    placeholder={`https://${n}.com/tu_usuario`} />
                ))}
              </>}

              {tab === 'images' && <>
                <h2 className="font-display text-xl font-bold text-cream mb-2">Imágenes</h2>
                <p className="text-cream/40 text-sm mb-6">Sube desde tu dispositivo o pega una URL externa.</p>
                <ImageUploader label="Hero — Imagen principal"  value={local.heroImage}  onChange={v => set('heroImage', v)}  storagePath="hero_main" />
                <div className="border-t border-white/5 pt-6">
                  <ImageUploader label="Hero — Imagen secundaria" value={local.heroImage2} onChange={v => set('heroImage2', v)} storagePath="hero_secondary" />
                </div>
                <div className="border-t border-white/5 pt-6">
                  <ImageUploader label="Imagen 'Sobre Nosotros'"  value={local.aboutImage} onChange={v => set('aboutImage', v)} storagePath="about" />
                </div>
                <div className="border-t border-white/5 pt-6">
                  <GalleryUploader gallery={local.gallery || []} onChange={v => set('gallery', v)} />
                </div>
              </>}

              {tab === 'stats' && <>
                <h2 className="font-display text-xl font-bold text-cream mb-6">Estadísticas</h2>
                {(local.stats || []).map((stat, i) => (
                  <div key={i} className="grid grid-cols-2 gap-3 p-4 border border-white/5 bg-black-card mb-3">
                    <div>
                      <label className="block text-xs tracking-[0.2em] uppercase text-cream/50 mb-2">Valor</label>
                      <input value={stat.value} onChange={e => {
                        const u = [...local.stats]; u[i] = { ...u[i], value: e.target.value }; set('stats', u)
                      }} className="w-full px-4 py-3 text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs tracking-[0.2em] uppercase text-cream/50 mb-2">Etiqueta</label>
                      <input value={stat.label} onChange={e => {
                        const u = [...local.stats]; u[i] = { ...u[i], label: e.target.value }; set('stats', u)
                      }} className="w-full px-4 py-3 text-sm" />
                    </div>
                  </div>
                ))}
              </>}

              {tab === 'plans' && <>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-display text-xl font-bold text-cream">Planes & Precios</h2>
                  <button onClick={handlePlanAdd} className="btn-outline-gold flex items-center gap-2 text-xs py-2 px-3">
                    <FaPlus size={10} /> Añadir
                  </button>
                </div>
                {(local.plans || []).map((plan, i) => (
                  <PlanEditor key={plan.id || i} plan={plan} index={i}
                    onChange={handlePlanChange} onDelete={handlePlanDelete} total={local.plans.length} />
                ))}
                {(!local.plans || local.plans.length === 0) && (
                  <div className="text-center py-12 border border-dashed border-white/10">
                    <p className="text-cream/30 text-sm mb-4">No hay planes</p>
                    <button onClick={handlePlanAdd} className="btn-gold text-xs py-2 px-5">Crear plan</button>
                  </div>
                )}
              </>}

              {tab === 'lang' && <LangTab />}

            </div>
          </div>
        </main>
      </div>
    </div>
  )
}