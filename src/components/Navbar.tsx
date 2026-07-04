import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const navItems = ['Home', 'About', 'Skills', 'Projects', 'Contact']

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const sectionIds = ['home', 'about', 'skills', 'projects', 'contact']

    const updateActiveSection = () => {
      const scrollPosition = window.scrollY + 120
      let current = 'home'

      for (const id of sectionIds) {
        const element = document.getElementById(id)
        if (element) {
          const offsetTop = element.offsetTop
          if (scrollPosition >= offsetTop) {
            current = id
          }
        }
      }

      setActiveSection(current)
    }

    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection)

    return () => window.removeEventListener('scroll', updateActiveSection)
  }, [])

  const isSkillsSection = activeSection === 'skills'

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-transparent py-6 transition-all duration-500">
      <div className="mx-auto flex w-[min(1200px,calc(100%-2rem))] items-center justify-between gap-4">
        <a href="#home" className="flex items-center gap-2 text-white">
          <span className="text-2xl font-semibold tracking-tight">Harini</span>
          <span className="mt-1 inline-block h-2 w-2 rounded-full bg-[#0b3d91]" />
        </a>

        <nav className="hidden items-center gap-8 text-sm uppercase tracking-[0.3em] md:flex">
          {navItems.map((item) => {
            const section = item.toLowerCase()
            const linkColor = isSkillsSection ? 'text-black' : 'text-white/80'
            const hoverColor = isSkillsSection ? 'hover:text-black' : 'hover:text-white'

            return (
              <a
                key={item}
                href={`#${section}`}
                className={`relative transition duration-300 ${linkColor} ${hoverColor}`}
              >
                <span className="relative after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-full">
                  {item}
                </span>
              </a>
            )
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a href="#contact" className="rounded-full border border-white/20 bg-white px-5 py-2 text-sm font-semibold text-black transition hover:scale-[1.02] hover:border-white">
            Hire Me
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white shadow-lg shadow-black/20 md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span className="text-lg">{mobileOpen ? '×' : '≡'}</span>
        </button>
      </div>

      {mobileOpen ? (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="mx-auto mt-4 overflow-hidden rounded-3xl border border-white/10 bg-[#0b3d91] bg-opacity-95 px-6 py-6 shadow-2xl shadow-black/30 md:hidden"
        >
          <div className="flex flex-col gap-4 text-white">
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="block text-xl font-semibold uppercase tracking-[0.35em] transition hover:text-black" onClick={() => setMobileOpen(false)}>
                {item}
              </a>
            ))}
          </div>
        </motion.div>
      ) : null}
    </header>
  )
}
