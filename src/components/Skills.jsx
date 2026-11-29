import { motion } from 'framer-motion';
import { BarChart3, Code2, Database, Layout, Server } from 'lucide-react';
import SectionHeading from './SectionHeading';
import TiltCard from './TiltCard';
import { skillCategories } from '../data/portfolioData';

const iconMap = {
  Layout,
  Server,
  Code2,
  Database,
  BarChart3,
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-[#040712]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Stack"
          title="Skills & Technologies"
          subtitle="Interactive skill modules grouped across frontend, backend, programming languages, databases, and analytics."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => {
            const Icon = iconMap[category.icon] || Code2;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <TiltCard className="h-full">
                  <div className="group h-full glass-panel rounded-2xl p-6 hover:border-cyan-400/40 transition-all relative overflow-hidden">
                    {/* Animated Neon Top Bar */}
                    <div
                      className={`absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r ${category.glow} opacity-70 group-hover:opacity-100 transition-opacity`}
                    />

                    <div className="flex items-center gap-3.5 mb-5">
                      <div
                        className={`w-11 h-11 rounded-xl bg-gradient-to-br ${category.glow} p-[1px] shadow-lg`}
                      >
                        <div className="w-full h-full rounded-[11px] bg-[#060a17] flex items-center justify-center text-white">
                          <Icon className="w-5 h-5" />
                        </div>
                      </div>
                      <h3 className="text-lg font-bold text-white">{category.title}</h3>
                    </div>

                    <div className="space-y-3">
                      {category.skills.map((skill) => (
                        <div key={skill} className="space-y-1.5">
                          <div className="flex items-center justify-between text-sm">
                            <span className="font-medium text-slate-200">{skill}</span>
                            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
                          </div>
                          {/* Animated neon energy bar (decorative, no fake percentages) */}
                          <div className="h-1 w-full rounded-full bg-white/10 overflow-hidden">
                            <motion.div
                              initial={{ scaleX: 0 }}
                              whileInView={{ scaleX: 1 }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.8, delay: 0.15 }}
                              style={{ originX: 0 }}
                              className={`h-full w-full bg-gradient-to-r ${category.glow} opacity-75`}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
