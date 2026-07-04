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
            Harini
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
            <p className="text-white/60">© 2026 Harini</p>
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
              href="mailto:hariniramesh712@gmail.com" 
              className="inline-block border-b border-white/30 pb-1 text-xs text-white/70 transition hover:border-white hover:text-white"
            >
              hariniramesh712@gmail.com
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
            <div className="flex items-center justify-end gap-4 md:justify-start">
              <a
                href="https://github.com/hariniramesh712"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition hover:bg-white/10 hover:text-white"
                aria-label="GitHub"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.416-4.042-1.416-.546-1.387-1.333-1.757-1.333-1.757-1.089-.744.084-.729.084-.729 1.205.084 1.84 1.236 1.84 1.236 1.07 1.835 2.807 1.305 3.492.998.108-.776.418-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.468-2.381 1.235-3.221-.123-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.301 1.23a11.52 11.52 0 013.003-.404c1.02.005 2.045.138 3.003.404 2.292-1.552 3.298-1.23 3.298-1.23.653 1.653.241 2.873.118 3.176.77.84 1.233 1.911 1.233 3.221 0 4.61-2.804 5.625-5.476 5.921.43.371.815 1.102.815 2.222 0 1.606-.015 2.896-.015 3.293 0 .322.216.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/hariniramesh712"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition hover:bg-white/10 hover:text-white"
                aria-label="LinkedIn"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.039-1.852-3.039-1.853 0-2.136 1.445-2.136 2.939v5.669H9.351V9h3.414v1.561h.049c.476-.9 1.637-1.852 3.368-1.852 3.604 0 4.27 2.373 4.27 5.458v6.285zM5.337 7.433a2.062 2.062 0 01-2.063-2.062 2.062 2.062 0 012.063-2.063 2.062 2.062 0 012.062 2.063 2.062 2.062 0 01-2.062 2.062zm1.777 13.019H3.56V9h3.554v11.452zM22.225 0H1.771C.792 0 0 .771 0 1.727v20.545C0 23.229.792 24 1.771 24h20.451C23.2 24 24 23.229 24 22.273V1.727C24 .771 23.2 0 22.225 0z" />
                </svg>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}
