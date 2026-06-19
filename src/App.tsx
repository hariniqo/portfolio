import Navbar from './components/Navbar'
import Preloader from './components/Preloader'
import Hero from './components/Hero'
import AboutSection from './components/AboutSection'
import ServiceSection from './components/ServiceSection'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-black text-white">
      <Preloader />
      <Navbar />
      <main className="pt-[88px]">
        <Hero />
        <AboutSection />
        <ServiceSection />
        <Footer />
      </main>
    </div>
  )
}

export default App
