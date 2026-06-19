import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const FILL_DURATION = 1.6
const TOTAL_DURATION = 2.5

export default function Preloader() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timeout = window.setTimeout(() => setVisible(false), TOTAL_DURATION * 1000)
    return () => window.clearTimeout(timeout)
  }, [])

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="fixed inset-0 z-[100000] flex items-center justify-center overflow-hidden bg-[#ff2a2a] text-white"
          initial={{ opacity: 0, y: 0, scale: 1 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: '-100%', scale: 0.97 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative mx-auto flex w-full max-w-6xl items-center justify-center px-6 text-center">
            <span className="absolute inset-x-0 top-1/2 -z-10 -translate-y-1/2 whitespace-nowrap text-[clamp(5rem,12vw,9rem)] font-black uppercase tracking-[-0.12em] text-white/10 select-none">
              Leeshark.
            </span>

            <div className="relative inline-flex overflow-hidden whitespace-nowrap text-[clamp(4rem,10vw,8rem)] font-black uppercase tracking-[-0.1em] leading-[0.95]">
              <motion.span
                className="block text-white"
                initial={{ clipPath: 'inset(100% 0 0 0)' }}
                animate={{ clipPath: 'inset(0% 0 0 0)' }}
                transition={{ duration: FILL_DURATION, ease: [0.22, 1, 0.36, 1] }}
              >
                Leeshark.
              </motion.span>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
