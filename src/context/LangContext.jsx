import React, { createContext, useContext, useState, useEffect } from 'react'
import { it } from '../i18n/it'
import { es } from '../i18n/es'
import { en } from '../i18n/en'
import { de } from '../i18n/de'
import { fr } from '../i18n/fr'
import { pt } from '../i18n/pt'
import { ar } from '../i18n/ar'
import { ru } from '../i18n/ru'
import { doc, setDoc } from 'firebase/firestore'
import { db } from '../firebase'

export const LANGS = { it, es, en, de, fr, pt, ar, ru }

export const LANG_META = {
  it: { flag: '🇮🇹', name: 'Italiano',  nativeName: 'Italiano',  rtl: false },
  es: { flag: '🇪🇸', name: 'Español',   nativeName: 'Español',   rtl: false },
  en: { flag: '🇬🇧', name: 'English',   nativeName: 'English',   rtl: false },
  de: { flag: '🇩🇪', name: 'Deutsch',   nativeName: 'Deutsch',   rtl: false },
  fr: { flag: '🇫🇷', name: 'Français',  nativeName: 'Français',  rtl: false },
  pt: { flag: '🇧🇷', name: 'Português', nativeName: 'Português', rtl: false },
  ar: { flag: '🇸🇦', name: 'العربية',   nativeName: 'العربية',   rtl: true  },
  ru: { flag: '🇷🇺', name: 'Русский',   nativeName: 'Русский',   rtl: false },
}

const LangContext = createContext(null)

export function LangProvider({ children }) {
  const [lang, setLang] = useState('it')

  // Apply RTL to document when language changes
  useEffect(() => {
    const isRtl = LANG_META[lang]?.rtl ?? false
    document.documentElement.setAttribute('dir', isRtl ? 'rtl' : 'ltr')
    document.documentElement.setAttribute('lang', lang)
  }, [lang])

  // switchLang persists directly to Firebase — no stale closure from siteData
  const switchLang = async (code) => {
    if (!LANGS[code]) return
    setLang(code)
    try {
      await setDoc(doc(db, 'siteConfig', 'main'), { lang: code }, { merge: true })
    } catch (e) {
      console.warn('Could not persist lang to Firebase:', e.message)
    }
  }

  // Read initial lang from Firebase on mount (via siteConfig doc)
  // We subscribe to siteData changes via a separate effect once SiteContext loads
  const syncFromFirebase = (savedLang) => {
    if (savedLang && LANGS[savedLang] && savedLang !== lang) {
      setLang(savedLang)
    }
  }

  return (
    <LangContext.Provider value={{ lang, t: LANGS[lang], switchLang, syncFromFirebase, LANG_META }}>
      {children}
    </LangContext.Provider>
  )
}

export const useLang = () => useContext(LangContext)