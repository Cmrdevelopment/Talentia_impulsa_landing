import Navbar from '@/components/Landing/Navbar'
import Hero from '@/components/Landing/Hero'
import Services from '@/components/Landing/Services'
import Process from '@/components/Landing/Process'
import Solution from '@/components/Landing/Solution'
import Testimonials from '@/components/Landing/Testimonials'
import Contact from '@/components/Landing/Contact'
import Footer from '@/components/Landing/Footer'

export default function Landing() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Process />
        <Solution />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
