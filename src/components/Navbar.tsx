import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const navItems = ['Home', 'About', 'Skills', 'Projects', 'Contact']

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-black/90 backdrop-blur-xl py-3 shadow-2xl shadow-black/20' : 'bg-transparent py-6'}`}>
      <div className="mx-auto flex w-[min(1200px,calc(100%-2rem))] items-center justify-between gap-4">
        <a href="#home" className="flex items-center gap-2 text-white">
          <span className="text-2xl font-semibold tracking-tight">Leeshark</span>
          <span className="mt-1 inline-block h-2 w-2 rounded-full bg-[#ff2a2a]" />
        </a>

        <nav className="hidden items-center gap-8 text-sm uppercase tracking-[0.3em] text-white/80 md:flex">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="relative transition duration-300 hover:text-white">
              <span className="relative after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full">
                {item}
              </span>
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a href="#contact" className="rounded-full border border-white/20 bg-white px-5 py-2 text-sm font-semibold text-black transition hover:scale-[1.02] hover:border-white">
            Hire Me
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white shadow-lg shadow-black/20 md:hidden"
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
          className="mx-auto mt-4 overflow-hidden rounded-3xl border border-white/10 bg-[#ff2a2a] bg-opacity-95 px-6 py-6 shadow-2xl shadow-black/30 md:hidden"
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
