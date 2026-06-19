import { motion } from 'framer-motion'
import { useRef, useState } from 'react'
import heroVideo from '../assets/hero-video.mp4'

const heroText = [
  "Hi, I'm a",
  'Full Stack Developer',
]

export default function Hero() {
  const [isPlaying, setIsPlaying] = useState(false)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const label = isPlaying ? 'PAUSE' : 'PLAY REEL'

  const togglePlayback = () => {
    setIsPlaying((current) => {
      const next = !current
      if (videoRef.current) {
        if (next) {
          videoRef.current.play().catch(() => {
            // Handle autoplay policy restrictions
          })
        } else {
          videoRef.current.pause()
        }
      }
      return next
    })
  }

  return (
    <section id="home" className="relative h-screen overflow-hidden bg-black text-white">
      <div className="absolute inset-0">
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          src={heroVideo}
          muted
          loop
          playsInline
          preload="metadata"
          controls={false}
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative mx-auto flex h-screen w-[min(1200px,calc(100%-2rem))] flex-col justify-between py-24">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, ease: 'easeOut' }}
            className="space-y-8 pt-12 lg:pt-0"
          >
            <div className="space-y-6 text-white">
              <p className="text-xs uppercase tracking-[0.5em] text-[#ff2a2a]">Welcome</p>
              <h1 className="text-[clamp(2.8rem,7vw,5.5rem)] font-black leading-[0.92] tracking-[-0.08em]">
                {heroText[0]}
                <br />
                <span className="text-stroke text-[#ff2a2a]">
                  {heroText[1]}
                </span>
              </h1>
              <p className="max-w-2xl text-sm leading-8 text-white/85 sm:text-base">
                I design and build premium digital experiences using React, Node.js, and Tailwind CSS—crafting performant, scalable applications that delight users.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.05, delay: 0.15, ease: 'easeOut' }}
              className="flex flex-wrap gap-4 pt-2"
            >
              <a href="#projects" className="inline-flex rounded-full bg-white px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-black transition duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-white/20">
                View My Work
              </a>
              <a href="#contact" className="inline-flex rounded-full border border-white/30 bg-white/5 px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-white backdrop-blur-sm transition duration-300 hover:border-white/60 hover:bg-white/10 hover:scale-[1.02]">
                Contact Me
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.05, delay: 0.25, ease: 'easeOut' }}
            className="flex items-center justify-center"
          >
            <div className="relative flex h-[380px] w-[380px] max-w-full items-center justify-center rounded-full border border-white/20 bg-white/[0.03] p-8 shadow-[0_40px_140px_rgba(0,0,0,0.4)] backdrop-blur-xl">
              <button
                type="button"
                onClick={togglePlayback}
                className="group relative flex h-28 w-28 items-center justify-center rounded-full border border-white/25 bg-black/70 text-white transition-all duration-300 hover:scale-[1.06] hover:border-white/50 hover:shadow-[0_0_40px_rgba(255,42,42,0.3)]"
                aria-label={`${label.toLowerCase()} video`}
              >
                <span className="absolute inset-0 rounded-full bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition duration-300" />
                <span className="relative z-10 inline-flex h-14 w-14 items-center justify-center rounded-full bg-black/60 text-3xl font-black">
                  {isPlaying ? '⏸' : '▶'}
                </span>
              </button>
              <div className="absolute bottom-6 flex w-full flex-col items-center gap-2 text-center text-xs uppercase tracking-[0.38em] text-white/70 font-semibold">
                <span>{label}</span>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-8 hidden justify-center md:flex">
          <div className="flex flex-col items-center gap-4 text-xs uppercase tracking-[0.4em] text-white/60 font-medium">
            <span>Scroll</span>
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="flex flex-col items-center"
            >
              <span className="text-lg">↓</span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
