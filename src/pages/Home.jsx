import React from 'react'
import HeroSection       from '../components/sections/HeroSection'
import StatsSection      from '../components/sections/StatsSection'
import ServicesSection   from '../components/sections/ServicesSection'
import PlansSection      from '../components/sections/PlansSection'
import AboutSection      from '../components/sections/AboutSection'
import GallerySection    from '../components/sections/GallerySection'
import TestimonialsSection from '../components/sections/TestimonialsSection'
import ContactSection    from '../components/sections/ContactSection'

export default function Home() {
  return (
    <main>
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <PlansSection />
      <AboutSection />
      <GallerySection />
      <TestimonialsSection />
      <ContactSection />
    </main>
  )
}
