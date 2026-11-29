import { motion } from 'framer-motion';
import { Award, BookOpen, GraduationCap } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { educationList } from '../data/portfolioData';

export default function Education() {
  return (
    <section
      id="education"
      className="py-24 relative bg-[#03050c] border-y border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic Timeline"
          subtitle="My formal education in Computer Engineering, Higher Secondary, and Secondary schooling."
        />

        <div className="relative max-w-3xl">
          {/* Glowing Vertical Timeline Line */}
          <div
            aria-hidden="true"
            className="absolute left-5 sm:left-6 top-2 bottom-2 w-0.5 bg-gradient-to-b from-cyan-400 via-purple-500 to-blue-900"
          />

          <div className="space-y-8">
            {educationList.map((edu, index) => {
              const Icon = index === 0 ? GraduationCap : index === 1 ? BookOpen : Award;
              return (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  className="relative pl-14 sm:pl-16"
                >
                  {/* Node */}
                  <div
                    className={`absolute left-1 sm:left-2 top-5 w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                      edu.isCurrent
                        ? 'bg-gradient-to-br from-cyan-400 to-purple-500 border-[#03050c] text-white shadow-[0_0_20px_rgba(34,211,238,0.6)]'
                        : 'bg-[#080d1e] border-cyan-400/60 text-cyan-300'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>

                  {/* Card */}
                  <div className="glass-panel rounded-2xl p-6 hover:border-cyan-400/40 transition-all">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
                          {edu.level}
                        </span>
                        <h3 className="text-lg sm:text-xl font-bold text-white mt-1">
                          {edu.institution}
                        </h3>
                      </div>

                      {edu.score && (
                        <span className="px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold bg-purple-500/15 text-purple-300 border border-purple-500/30">
                          {edu.score}
                        </span>
                      )}
                    </div>

                    <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                      {edu.details}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
