import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Clock, ExternalLink, FolderGit2, Info } from 'lucide-react';
import SectionHeading from './SectionHeading';
import TiltCard from './TiltCard';
import { GithubIcon } from './BrandIcons';
import { projectsList } from '../data/portfolioData';

export default function Projects() {
  const [notice, setNotice] = useState(null);

  const handlePlaceholderClick = (projectTitle, type) => {
    setNotice(`${type} link for ${projectTitle} is a placeholder until the actual URL is added.`);
    setTimeout(() => setNotice(null), 3500);
  };

  return (
    <section
      id="projects"
      className="py-24 relative bg-[#03050c] border-y border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Projects"
          title="Featured Projects"
          subtitle="Interactive 3D cards showcasing full-stack, backend, and decision-support software projects."
        />

        <AnimatePresence>
          {notice && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-6 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-cyan-500/10 border border-cyan-400/30 text-sm text-cyan-200"
            >
              <Info className="w-4 h-4 shrink-0 text-cyan-400" />
              <span>{notice}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {projectsList.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <TiltCard className="h-full">
                <article className="group h-full flex flex-col justify-between glass-panel rounded-2xl overflow-hidden hover:border-cyan-400/45 transition-all">
                  <div>
                    <div
                      className={`p-6 bg-gradient-to-br ${project.accent} border-b border-white/10`}
                    >
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold bg-[#060a17]/80 text-cyan-300 border border-cyan-400/25 mb-3">
                        <FolderGit2 className="w-3.5 h-3.5" />
                        {project.category}
                      </span>
                      <h3 className="text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {project.title}
                      </h3>
                    </div>

                    <div className="p-6 space-y-4">
                      <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-2 pt-1">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white/5 text-slate-200 border border-white/10"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-white/10 bg-[#050814]/80 flex items-center gap-3">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-white/10 text-white hover:bg-cyan-500/20 border border-white/10 transition-colors"
                      >
                        <GithubIcon className="w-4 h-4" />
                        GitHub
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handlePlaceholderClick(project.title, 'GitHub')}
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border border-dashed border-slate-700 text-slate-400 hover:border-cyan-400/50 hover:text-cyan-300 transition-colors cursor-pointer"
                      >
                        <GithubIcon className="w-4 h-4" />
                        GitHub (Placeholder)
                      </button>
                    )}

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-cyan-500 to-purple-600 text-white hover:opacity-90 transition-opacity"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Live Demo
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handlePlaceholderClick(project.title, 'Live Demo')}
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border border-dashed border-slate-700 text-slate-400 hover:border-purple-400/50 hover:text-purple-300 transition-colors cursor-pointer"
                      >
                        <Clock className="w-4 h-4" />
                        Live Demo (Placeholder)
                      </button>
                    )}
                  </div>
                </article>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
