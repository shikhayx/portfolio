import { motion } from 'framer-motion';
import { ArrowRight, Code2, Cpu, Database, Mail, Terminal } from 'lucide-react';
import TechSculpture3D from './TechSculpture3D';
import TiltCard from './TiltCard';
import { personalInfo } from '../data/portfolioData';

const floatingTechBadges = [
  { icon: Code2, label: 'React', pos: '-top-4 -left-4', delay: 0 },
  { icon: Cpu, label: 'Java', pos: '-top-4 -right-4', delay: 0.6 },
  { icon: Database, label: 'MongoDB', pos: '-bottom-4 -left-4', delay: 1.2 },
  { icon: Terminal, label: 'Node.js', pos: '-bottom-4 -right-4', delay: 0.9 },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-[#03050c] bg-cyber-grid"
    >
      {/* Neon Background Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-32 h-[30rem] w-[30rem] rounded-full bg-purple-600/20 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-[32rem] w-[32rem] rounded-full bg-cyan-500/15 blur-[130px]"
      />

      {/* Interactive 3D Holographic Motherboard & Processor */}
      <TechSculpture3D />

      {/* Left Readability Vignette so 3D sculpture never obscures text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-full lg:w-3/5 bg-gradient-to-r from-[#03050c]/95 via-[#03050c]/70 to-transparent"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Hero Copy */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-400/30 bg-[#080d1e]/80 backdrop-blur-md shadow-[0_0_25px_rgba(34,211,238,0.15)]">
              <Cpu className="w-4 h-4 text-cyan-400" />
              <span className="font-mono text-xs font-semibold tracking-widest text-cyan-300 uppercase">
                {personalInfo.roleTitle}
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.05]">
              <span className="bg-gradient-to-r from-white via-cyan-200 to-purple-300 bg-clip-text text-transparent">
                SHIKHA YADAV
              </span>
            </h1>

            <p className="font-mono text-sm sm:text-base font-semibold tracking-wider text-purple-300 uppercase leading-relaxed">
              &ldquo;{personalInfo.tagline}&rdquo;
            </p>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              {personalInfo.heroIntro}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white shadow-[0_0_30px_rgba(34,211,238,0.35)] hover:shadow-[0_0_40px_rgba(168,85,247,0.5)] transition-all hover:-translate-y-0.5"
              >
                Explore My Projects
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-sm border border-cyan-400/35 bg-[#080d1e]/75 backdrop-blur-md text-slate-100 hover:border-cyan-400 hover:bg-cyan-500/10 transition-all hover:-translate-y-0.5"
              >
                <Mail className="w-4 h-4 text-cyan-400" />
                Contact Me
              </a>
            </div>
          </motion.div>

          {/* Right Anime-Style Developer Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <motion.div
              animate={{ y: [-7, 7, -7] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-64 sm:w-72 md:w-80"
            >
              {/* Outer Neon Glow */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-full bg-gradient-to-tr from-cyan-500/35 via-blue-500/25 to-purple-600/40 blur-2xl"
              />

              {/* Floating Tech Icons Around Portrait */}
              {floatingTechBadges.map((badge) => {
                const Icon = badge.icon;
                return (
                  <motion.div
                    key={badge.label}
                    animate={{ y: [-5, 5, -5] }}
                    transition={{
                      duration: 3.6,
                      repeat: Infinity,
                      delay: badge.delay,
                      ease: 'easeInOut',
                    }}
                    className={`hidden sm:flex absolute ${badge.pos} z-20 items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#070b18]/90 backdrop-blur-md border border-cyan-400/35 shadow-[0_0_20px_rgba(34,211,238,0.25)]`}
                  >
                    <Icon className="w-3.5 h-3.5 text-cyan-400" />
                    <span className="font-mono text-[11px] font-semibold text-slate-200">
                      {badge.label}
                    </span>
                  </motion.div>
                );
              })}

              <TiltCard>
                <div className="relative rounded-full p-[3px] bg-gradient-to-tr from-cyan-400 via-blue-500 to-purple-600 shadow-[0_0_45px_rgba(34,211,238,0.3)]">
                  <div className="rounded-full overflow-hidden bg-[#060a17] p-1.5">
                    <div className="relative aspect-square w-full rounded-full overflow-hidden bg-[#080d1e]">
                      <img
                        src={personalInfo.profileImagePath}
                        alt="Shikha Yadav - Anime Developer Portrait"
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
