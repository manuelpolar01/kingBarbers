import React, { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { SiteProvider } from './context/SiteContext'
import { LangProvider, useLang } from './context/LangContext'
import { useSite } from './context/SiteContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Admin from './pages/Admin'
import NotFound from './pages/NotFound'

// Syncs the lang stored in Firebase/siteData into LangContext on first load
function LangSync() {
  const { siteData } = useSite()
  const { syncFromFirebase } = useLang()
  useEffect(() => {
    if (siteData?.lang) {
      syncFromFirebase(siteData.lang)
    }
  }, [siteData?.lang])
  return null
}

export default function App() {
  return (
    <SiteProvider>
      <LangProvider>
        <LangSync />
        <Toaster
          position="top-right"
          toastOptions={{
            style: { background: '#161616', color: '#F5EDD8', border: '1px solid #C9A84C' },
            success: { iconTheme: { primary: '#C9A84C', secondary: '#0A0A0A' } },
          }}
        />
        <Routes>
          <Route path="/"      element={<><Navbar /><Home /><Footer /></>} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*"      element={<><Navbar /><NotFound /><Footer /></>} />
        </Routes>
      </LangProvider>
    </SiteProvider>
  )
}