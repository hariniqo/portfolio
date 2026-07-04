import { motion } from 'framer-motion'
import employeePhoto from '../assets/about/hero.png'

const skillLogos = [
  { name: 'React', label: 'React', emoji: '⚛️' },
  { name: 'Node', label: 'Node.js', emoji: '⬢' },
  { name: 'MongoDB', label: 'MongoDB', emoji: '🍃' },
]

export default function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden bg-[#0b3d91] py-24 text-white">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-16 px-6 lg:flex-row lg:items-center lg:gap-10">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative w-full max-w-xl"
        >
          <div className="absolute left-6 top-0 flex h-28 w-16 items-center justify-center rounded-b-3xl bg-black/80">
            <span className="block h-12 w-1 rounded-full bg-white/70" />
          </div>
          <div className="relative overflow-hidden rounded-[2rem] border border-black/20 bg-[#1f1f1f] p-8 shadow-[0_35px_80px_rgba(0,0,0,0.35)]">
            <div className="absolute -left-8 top-2 h-16 w-16 rounded-full bg-black/90" />
            <div className="absolute right-6 top-6 h-12 w-12 rounded-full border border-white/20 bg-white/10" />
            <div className="flex flex-col gap-6">
              <div className="inline-flex w-fit max-w-full overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#111111] shadow-[0_30px_60px_rgba(0,0,0,0.25)]">
                <img
                  src={employeePhoto}
                  alt="Employee photo"
                  className="block h-auto max-w-full object-contain bg-black"
                />
              </div>
              <div className="space-y-3 text-sm text-white/70">
                <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2">
                  <span className="inline-block h-3 w-3 rounded-full bg-[#0b3d91]" />
                  <span>Employee ID</span>
                </div>
                <p className="text-xs uppercase tracking-[0.3em] text-white/60">Developer pass</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="space-y-10"
        >
          <h2 className="text-5xl font-black uppercase tracking-[-0.08em] text-black">Hello!</h2>
            <div className="space-y-6 rounded-[2rem] border border-black/10 bg-black/10 p-8 shadow-[0_30px_80px_rgba(0,0,0,0.2)]">
            <p className="text-lg leading-8 text-white/95">
              I’m <span className="font-black uppercase text-black">Harini</span>, an aspiring full-stack developer building bold interfaces, scalable systems, and polished digital experiences for modern brands.
            </p>
            <p className="max-w-2xl text-base leading-8 text-white/80">
              I blend creativity and engineering to deliver fast, responsive, and intuitive applications that feel premium and reliable on every device.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {skillLogos.map((logo) => (
              <motion.div
                key={logo.name}
                whileHover={{ y: -8 }}
                className="flex items-center justify-center rounded-[1.75rem] border border-white/15 bg-white/10 p-8 text-center shadow-[0_25px_60px_rgba(0,0,0,0.22)]"
              >
                <div>
                  <div className="mb-4 text-4xl">{logo.emoji}</div>
                  <p className="text-lg font-semibold text-white">{logo.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="mt-20 overflow-hidden">
        <svg viewBox="0 0 1440 120" className="block w-full" preserveAspectRatio="none">
          <path d="M0,80 C480,120 960,20 1440,80 L1440,120 L0,120 Z" fill="#ffffff" />
        </svg>
      </div>
    </section>
  )
}
