import { motion } from 'framer-motion';
import { WHY_DESTINIONE_POINTS } from '../data/destinioneData';
import { LINE_REVEAL, SECTION_REVEAL, STAGGER_CONTAINER, STAGGER_ITEM } from '../lib/motion';

export function WhyChooseSection() {
  return (
    <section
      id="why-destinione"
      className="border-b border-white/[0.08] py-18 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <motion.div
            variants={SECTION_REVEAL}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-3 font-mono text-xs tracking-[0.16em] text-slate-400">
              <span className="text-cyan-300">04</span>
              <motion.span
                variants={LINE_REVEAL}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="h-px w-6 bg-white/25"
                aria-hidden="true"
              />
              <span>WHY DESTINIONE</span>
            </div>
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              One ecosystem.
              <br />
              Multiple capabilities.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="mt-4 max-w-md text-sm leading-relaxed text-slate-300 sm:text-base"
            >
              Instead of coordinating separate vendors for print, translation, engineering,
              and media strategy, Destiny Communications connects every discipline under one team.
            </motion.p>
          </motion.div>

          <motion.div
            variants={STAGGER_CONTAINER}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="divide-y divide-white/10 border-t border-b border-white/10 lg:col-span-7"
          >
            {WHY_DESTINIONE_POINTS.map((point) => (
              <motion.div
                key={point.number}
                variants={STAGGER_ITEM}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
                className="grid gap-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
              >
                <div className="font-mono text-xs text-[#A3FF12] sm:col-span-2">
                  {point.number}
                </div>
                <h3 className="font-display text-lg font-semibold text-white sm:col-span-4">
                  {point.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-300 sm:col-span-6">
                  {point.summary}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
