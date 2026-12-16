import { motion } from 'framer-motion';

export function DivisionVisual({ type }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.24 }}
      className="relative h-36 w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#041518]"
    >
      {type === 'news' && (
        <div className="grid h-full grid-cols-12 gap-3 p-4">
          <motion.div
            whileHover={{ y: -2 }}
            className="col-span-7 flex flex-col justify-between rounded-lg border border-white/10 bg-[#071F24] p-3"
          >
            <span className="font-mono text-[10px] tracking-wider text-[#A3FF12]">LATEST IN INDIA</span>
            <div className="space-y-1.5">
              <div className="h-2 w-4/5 rounded bg-white/25" />
              <div className="h-2 w-3/5 rounded bg-white/15" />
            </div>
          </motion.div>
          <div className="col-span-5 flex flex-col justify-between gap-2">
            <motion.div
              whileHover={{ x: 2 }}
              className="flex-1 rounded-lg border border-white/10 bg-[#071F24] p-2.5"
            >
              <span className="font-mono text-[9px] text-slate-400">SPORTS</span>
              <div className="mt-1.5 h-1.5 w-3/4 rounded bg-white/20" />
            </motion.div>
            <motion.div
              whileHover={{ x: 2 }}
              className="flex-1 rounded-lg border border-white/10 bg-[#071F24] p-2.5"
            >
              <span className="font-mono text-[9px] text-cyan-300">NEWS ANALYSIS</span>
              <div className="mt-1.5 h-1.5 w-2/3 rounded bg-white/20" />
            </motion.div>
          </div>
        </div>
      )}

      {type === 'tech' && (
        <div className="grid h-full grid-cols-3 gap-2 p-4">
          {['IoT', 'Web Dev', 'Design', 'Embedded', 'RPA', 'Data Sci'].map((item, i) => (
            <motion.div
              key={item}
              whileHover={{ y: -2, borderColor: 'rgba(34, 211, 238, 0.45)' }}
              className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#071F24] px-2.5 py-2"
            >
              <span className="font-mono text-[9px] text-cyan-300">0{i + 1}</span>
              <span className="text-[11px] font-medium text-slate-200">{item}</span>
            </motion.div>
          ))}
        </div>
      )}

      {type === 'branding' && (
        <div className="flex h-full items-center justify-between gap-2 p-3 sm:gap-3 sm:p-4">
          {['YouTube', 'Instagram', 'Facebook'].map((platform) => (
            <motion.div
              key={platform}
              whileHover={{ y: -3, borderColor: 'rgba(167, 139, 250, 0.45)' }}
              className="flex h-full min-w-0 flex-1 flex-col justify-between rounded-lg border border-white/10 bg-[#071F24] p-2.5 sm:p-3"
            >
              <span className="h-1.5 w-6 rounded-full bg-violet-400/70 sm:w-8" />
              <span className="truncate font-mono text-[9px] text-slate-200 sm:text-[10px]">{platform}</span>
            </motion.div>
          ))}
        </div>
      )}

      {type === 'publishing' && (
        <div className="flex h-full items-end gap-2.5 px-4 pt-5 pb-4">
          {[
            { title: 'The Man You Must Meet', accent: 'border-[#A3FF12]/40' },
            { title: 'Choruses: Comfort & Praise', accent: 'border-cyan-400/40' },
            { title: 'Life Story (In the Way)', accent: 'border-white/20' },
          ].map((book) => (
            <motion.div
              key={book.title}
              whileHover={{ y: -4 }}
              className={`flex h-full flex-1 flex-col justify-between rounded-t-lg border bg-[#071F24] p-2.5 ${book.accent}`}
            >
              <span className="font-mono text-[9px] text-slate-400">IMPRINT</span>
              <span className="line-clamp-2 font-display text-[11px] font-semibold leading-tight text-slate-100">
                {book.title}
              </span>
            </motion.div>
          ))}
        </div>
      )}

      {type === 'ld' && (
        <div className="flex h-full flex-col justify-between p-4">
          <div className="flex items-center justify-between font-mono text-[10px] text-cyan-300">
            <span>LEARNING PATHWAYS</span>
            <span>4 TRACKS</span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {['Personal', 'Skills', 'Impact', 'Leader'].map((track, idx) => (
              <motion.div
                key={track}
                whileHover={{ y: -2, borderColor: 'rgba(34, 211, 238, 0.45)' }}
                className="rounded-lg border border-white/10 bg-[#071F24] p-2 text-center"
              >
                <div className="font-mono text-[9px] text-slate-400">0{idx + 1}</div>
                <div className="mt-1 text-[10px] font-medium text-slate-200">{track}</div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {type === 'merch' && (
        <div className="flex h-full flex-col justify-between gap-2 p-3 sm:p-4">
          <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
            {['Apparel', 'Accessories', 'Lifestyle'].map((cat) => (
              <motion.div
                key={cat}
                whileHover={{ y: -2 }}
                className="truncate rounded-lg border border-white/10 bg-[#071F24] px-2 py-2 text-center text-[10px] font-medium text-slate-200 sm:text-[11px]"
              >
                {cat}
              </motion.div>
            ))}
          </div>
          <motion.div
            whileHover={{ borderColor: 'rgba(163, 255, 18, 0.35)' }}
            className="flex flex-wrap items-center justify-between gap-x-1.5 gap-y-1 rounded-lg border border-white/10 bg-[#071F24] px-2.5 py-2 font-mono text-[9px] text-slate-400 sm:px-3 sm:text-[10px]"
          >
            <span>Design</span>
            <span aria-hidden="true">→</span>
            <span>Customize</span>
            <span aria-hidden="true">→</span>
            <span>Order</span>
            <span aria-hidden="true">→</span>
            <span className="text-[#A3FF12]">Deliver</span>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}
