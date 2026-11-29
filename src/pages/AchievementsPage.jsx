import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Award, ExternalLink, Globe, Medal, Sparkles, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading';
import TiltCard from '../components/TiltCard';
import { achievementsList } from '../data/portfolioData';

const iconMap = {
  Trophy,
  Medal,
  Award,
  Globe,
};

export default function AchievementsPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <section className="relative min-h-screen pt-28 pb-24 bg-[#03050c] bg-cyber-grid overflow-hidden">
      {/* Ambient Neon Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-purple-600/20 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-96 w-96 rounded-full bg-cyan-500/15 blur-[130px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-semibold text-cyan-300 bg-white/5 border border-cyan-400/25 hover:bg-cyan-500/10 hover:border-cyan-400/50 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </motion.div>

        <SectionHeading
          eyebrow="Achievements"
          title="Honors & Recognition"
          subtitle="Verified national and international milestones across hackathons and academic competitions."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {achievementsList.map((item, idx) => {
            const Icon = iconMap[item.icon] || Trophy;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: idx * 0.15 }}
              >
                <TiltCard className="h-full">
                  <article className="group h-full relative rounded-3xl p-[1.5px] bg-gradient-to-br from-cyan-400/50 via-blue-500/30 to-purple-600/50 shadow-[0_0_45px_rgba(34,211,238,0.12)] hover:shadow-[0_0_55px_rgba(168,85,247,0.22)] transition-all">
                    <div className="h-full rounded-[23px] bg-[#070b18]/95 backdrop-blur-xl p-7 sm:p-9 flex flex-col justify-between">
                      <div>
                        {/* Trophy / Medal Illustration Header */}
                        <div className="flex items-start justify-between gap-4 mb-6">
                          <div
                            className={`relative w-16 h-16 rounded-2xl bg-gradient-to-br ${item.accent} border border-cyan-400/30 flex items-center justify-center shadow-[0_0_25px_rgba(34,211,238,0.25)] group-hover:scale-105 transition-transform`}
                          >
                            <Icon className="w-8 h-8 text-cyan-300" />
                            <span
                              aria-hidden="true"
                              className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center"
                            >
                              <Sparkles className="w-2.5 h-2.5 text-white" />
                            </span>
                          </div>

                          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold bg-amber-500/10 text-amber-300 border border-amber-400/30">
                            {item.badge}
                          </span>
                        </div>

                        <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug group-hover:text-cyan-300 transition-colors">
                          {item.title}
                        </h3>

                        <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      <div className="mt-8 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-slate-400">
                        <span className="text-cyan-300/90">{item.organization}</span>
                        <div className="flex items-center gap-2">
                          {item.articleUrl && (
                            <a
                              href={item.articleUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 hover:bg-cyan-500/20 transition-colors"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                              Read Article
                            </a>
                          )}
                          <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-200">
                            {item.year}
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
