import { motion } from 'framer-motion';
import { WORKFLOW_STEPS } from '../data/destinioneData';
import { LINE_REVEAL, SECTION_REVEAL, STAGGER_CONTAINER, STAGGER_ITEM } from '../lib/motion';

export function WorkflowSection() {
  return (
    <section
      id="workflow"
      className="border-b border-white/[0.08] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={SECTION_REVEAL}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="block font-mono text-xs tracking-[0.18em] text-slate-400 uppercase"
            >
              How Destinione Works
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              From initial idea to real-world release.
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="max-w-md text-sm text-slate-400"
          >
            One structured process across print, editorial, software, branding, and learning.
          </motion.p>
        </motion.div>

        <div className="relative mt-10">
          {/* Desktop animated progress rail */}
          <motion.div
            variants={LINE_REVEAL}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            aria-hidden="true"
            className="hidden h-px w-full bg-white/15 lg:block"
          />

          <motion.div
            variants={STAGGER_CONTAINER}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid gap-8 border-l border-white/15 pl-6 lg:grid-cols-4 lg:gap-6 lg:border-l-0 lg:pt-8 lg:pl-0"
          >
            {WORKFLOW_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                variants={STAGGER_ITEM}
                whileHover={{ y: -2 }}
                className="relative transition-transform"
              >
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.12 + idx * 0.08, type: 'spring', stiffness: 320, damping: 20 }}
                  aria-hidden="true"
                  className="absolute -left-[29px] top-1 h-2.5 w-2.5 rounded-full border border-[#A3FF12] bg-[#041518] lg:-top-[37px] lg:left-0"
                />
                <div className="font-mono text-xs font-medium text-[#A3FF12]">{item.step}</div>
                <h3 className="mt-2 font-display text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
