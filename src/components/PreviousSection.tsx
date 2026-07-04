import { motion } from 'framer-motion'

const previousItems = [
  {
    title: 'Brand Revamp',
    description: 'Modernized digital identity and UI for a premium creative client.',
  },
  {
    title: 'Interactive Campaign',
    description: 'Built responsive web experiences with motion-led storytelling.',
  },
  {
    title: 'Product Launch',
    description: 'Delivered a polished front-end and deployment-ready launch site.',
  },
]

export default function PreviousSection() {
  return (
    <section id="previous" className="relative overflow-hidden bg-black py-28 text-white">
      <div className="mx-auto w-[min(1200px,calc(100%-2rem))]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-3xl space-y-6"
        >
          <span className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.35em] text-white/70 font-semibold">
            Previous
          </span>
          <h2 className="text-5xl font-black tracking-[-0.08em] text-white">
            A quick look at what came before
          </h2>
          <p className="max-w-2xl text-lg leading-8 text-white/70">
            These past projects set the tone for the polished, high-performance websites and applications I build today.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {previousItems.map((item) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75, ease: 'easeOut' }}
              className="rounded-[1.75rem] border border-white/10 bg-white/5 p-8 shadow-[0_25px_60px_rgba(0,0,0,0.25)]"
            >
              <p className="text-sm uppercase tracking-[0.35em] text-white/60">Previous</p>
              <h3 className="mt-4 text-2xl font-black tracking-[-0.04em] text-white">{item.title}</h3>
              <p className="mt-4 text-base leading-7 text-white/70">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
