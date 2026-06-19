import { motion } from 'framer-motion'
import { useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export default function Footer() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1])
  const y = useTransform(scrollYProgress, [0, 1], [40, 0])

  return (
    <footer id="contact" ref={ref} className="relative bg-[#111111] text-white">
      <div className="mx-auto w-[min(1200px,calc(100%-2rem))] space-y-24 py-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="space-y-6"
          >
            <p className="text-xs uppercase tracking-[0.4em] text-white/60 font-semibold">Services</p>
            <div className="space-y-3 text-sm uppercase tracking-[0.15em] text-white/70 leading-relaxed">
              <p className="transition hover:text-white hover:translate-x-1">Cinematic Production</p>
              <p className="transition hover:text-white hover:translate-x-1">Motion Graphics</p>
              <p className="transition hover:text-white hover:translate-x-1">Web Development</p>
              <p className="transition hover:text-white hover:translate-x-1">UI/UX Design</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
            className="space-y-8 text-center lg:text-left"
          >
            <div className="space-y-4">
              <p className="text-xs uppercase tracking-[0.4em] text-white/60 font-semibold">Experience</p>
              <p className="text-3xl font-black uppercase tracking-[-0.04em]">5+ Years</p>
              <a 
                href="#projects" 
                className="inline-block border-b border-white/30 pb-1 text-xs uppercase tracking-[0.35em] text-white/80 transition hover:border-white hover:text-white"
              >
                View Work
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-xs uppercase tracking-[0.4em] text-white/60 font-semibold">Availability</p>
            <div className="space-y-3 text-sm uppercase tracking-[0.15em] text-white/70">
              <p>Available Worldwide</p>
              <p>{new Date().getFullYear()}</p>
            </div>
          </motion.div>
        </div>

        <motion.div
          style={{ opacity, y }}
          className="relative overflow-hidden rounded-[3rem] border border-white/10 bg-white/5 p-16 shadow-[0_60px_160px_rgba(0,0,0,0.3)] backdrop-blur-sm text-center"
        >
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.95, ease: 'easeOut' }}
            className="text-[clamp(4rem,9vw,8rem)] font-black lowercase tracking-[-0.12em] text-white/20 select-none hover:text-white/30 transition duration-500"
          >
            leeshark
          </motion.h2>
        </motion.div>

        <div className="grid gap-8 border-t border-white/10 pt-16 text-xs uppercase tracking-[0.25em] text-white/60 md:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="space-y-4"
          >
            <p className="text-white/80 font-semibold">Contact</p>
            <p className="text-white/60">© 2026 Leeshark</p>
            <p className="text-white/50">Built with React</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
            className="space-y-4 text-center md:text-left"
          >
            <p className="text-white/80 font-semibold">Email</p>
            <a 
              href="mailto:hello@leeshark.dev" 
              className="inline-block border-b border-white/30 pb-1 text-white/70 transition hover:border-white hover:text-white"
            >
              hello@leeshark.dev
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}
            className="space-y-4 text-right md:text-left"
          >
            <p className="text-white/80 font-semibold">Links</p>
            <a 
              href="#privacy" 
              className="inline-block border-b border-white/30 pb-1 text-white/70 transition hover:border-white hover:text-white"
            >
              Privacy Policy
            </a>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}
