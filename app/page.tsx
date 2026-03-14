import LandingNavbar from '@/components/landing/navbar'
import Hero from '@/components/landing/hero'
import Stats from '@/components/landing/stats'
import Categories from '@/components/landing/categories'
import HowItWorks from '@/components/landing/how-it-works'
import CTA from '@/components/landing/cta'
import Footer from '@/components/landing/footer'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <LandingNavbar />
      <Hero />
      <Stats />
      <Categories />
      <HowItWorks />
      <CTA />
      <Footer />
    </div>
  )
}
