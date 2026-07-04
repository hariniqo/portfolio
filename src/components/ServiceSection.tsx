import { motion } from 'framer-motion'
import { useState } from 'react'

const cards = [
  { 
    num: '01',
    title: 'Define', 
    description: 'Clarify goals, audience, and product scope to build the right foundation.',
    rotation: 3,
  },
  { 
    num: '02',
    title: 'Design', 
    description: 'Craft polished interfaces and seamless interactions with premium detail.',
    rotation: -2.5,
  },
  { 
    num: '03',
    title: 'Build', 
    description: 'Develop robust front-end and back-end systems with modern tooling.',
    rotation: 2.8,
  },
  { 
    num: '04',
    title: 'Launch', 
    description: 'Deploy and optimize experiences to deliver measurable value.',
    rotation: -3.2,
  },
]

export default function ServiceSection() {
  const [activeCard, setActiveCard] = useState<number | null>(null)

  return (
    <section id="skills" className="relative overflow-hidden bg-white py-32 text-black">
      <div className="mx-auto w-[min(1200px,calc(100%-2rem))]">
        <div className="mb-20 max-w-3xl space-y-6">
          <span className="inline-flex rounded-full border border-black/10 bg-black/5 px-4 py-2 text-xs uppercase tracking-[0.4em] text-black/70 font-semibold">
            How we work
          </span>
          <h2 className="text-5xl font-black tracking-[-0.08em] leading-[0.95] text-black">Let us show you how we drive your brand to new heights</h2>
          <p className="max-w-2xl text-lg leading-8 text-black/70">
            A premium process that balances strategy, design, engineering, and launch preparation for memorable digital products.
          </p>
        </div>

        <div className="relative">
          <div className="grid gap-12 lg:grid-cols-2">
            {cards.map((card, index) => (
              <motion.div
                key={card.num}
                initial={{ opacity: 0, y: 40, x: index % 2 === 0 ? -60 : 60 }}
                whileInView={{ opacity: 1, y: 0, x: 0 }}
                onViewportEnter={() => setActiveCard(index)}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ duration: 0.75, ease: 'easeOut' }}
                whileHover={{ scale: 1.05, y: -8 }}
                className="group"
              >
                <motion.div
                  style={{ rotate: card.rotation }}
                  className={`relative rounded-[2rem] border-2 border-black/20 p-8 transition-all duration-500 ${
                    activeCard === index
                      ? 'bg-[#0b3d91] text-white shadow-[0_20px_60px_rgba(11,61,145,0.35)] border-[#0b3d91]'
                      : 'bg-white text-black shadow-[0_15px_40px_rgba(0,0,0,0.08)]'
                  }`}
                >
                  <div className="absolute -top-4 left-1/2 h-8 w-8 -translate-x-1/2 rounded-full border-2 border-current bg-current opacity-20" />
                  
                  <div className="space-y-4">
                    <p className={`text-sm font-italic font-serif transition-colors ${activeCard === index ? 'text-white/80' : 'text-black/60'}`}>
                      Step {card.num}
                    </p>
                    <h3 className="text-3xl font-black tracking-[-0.04em]">{card.title}</h3>
                    <p className={`text-base leading-7 transition-colors ${activeCard === index ? 'text-white/90' : 'text-black/70'}`}>
                      {card.description}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-24 flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            style={{ rotate: -4 }}
            className="inline-block border-2 border-black/20 bg-white px-8 py-5 text-xl font-black uppercase tracking-[0.08em] text-black shadow-[0_15px_40px_rgba(0,0,0,0.08)]"
          >
            Ready to be delivered!
          </motion.div>
        </div>
      </div>
    </section>
  )
}
