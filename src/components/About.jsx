import { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, Camera, GraduationCap, MapPin, User } from 'lucide-react';
import SectionHeading from './SectionHeading';
import TiltCard from './TiltCard';
import { personalInfo } from '../data/portfolioData';

export default function About() {
  const [photoMissing, setPhotoMissing] = useState(false);

  return (
    <section id="about" className="py-24 relative bg-[#040712]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Profile & About"
          title="About Me"
          subtitle="Engineering modern web experiences with clean code, scalable architecture, and creative precision."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Glowing 3D Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <TiltCard>
              <div className="relative rounded-3xl p-[1.5px] bg-gradient-to-br from-cyan-400/60 via-blue-500/40 to-purple-600/60 shadow-[0_0_50px_rgba(34,211,238,0.18)]">
                <div className="rounded-[23px] bg-[#070b19]/95 backdrop-blur-xl p-8 flex flex-col items-center text-center">
                  {/* Circular Profile Photo */}
                  <div className="relative mb-6">
                    <div
                      aria-hidden="true"
                      className="absolute -inset-2 rounded-full bg-gradient-to-tr from-cyan-400 to-purple-500 opacity-50 blur-md animate-pulse"
                    />
                    <div className="relative w-44 h-44 sm:w-48 sm:h-48 rounded-full p-1 bg-gradient-to-tr from-cyan-400 via-blue-500 to-purple-500 overflow-hidden shadow-2xl">
                      {!photoMissing ? (
                        <img
                          src={personalInfo.profileImagePath}
                          alt="Shikha Yadav"
                          onError={() => setPhotoMissing(true)}
                          className="w-full h-full rounded-full object-cover object-[50%_22%] bg-[#060a17]"
                        />
                      ) : (
                        <div className="w-full h-full rounded-full bg-[#060a17] flex flex-col items-center justify-center p-4 text-center">
                          <Camera className="w-8 h-8 text-cyan-400 mb-2" />
                          <span className="text-xs font-mono text-slate-300">
                            Place your photo at
                          </span>
                          <span className="text-[11px] font-mono text-cyan-400 mt-0.5">
                            public/profile.jpg
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-white tracking-tight">
                    {personalInfo.name}
                  </h3>
                  <p className="font-mono text-xs text-cyan-400 uppercase tracking-widest mt-1">
                    {personalInfo.degree}
                  </p>

                  <div className="w-full mt-6 pt-6 border-t border-white/10 space-y-3 text-left text-sm">
                    <div className="flex items-start gap-3 text-slate-300">
                      <User className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-white">Name:</strong> {personalInfo.name}
                      </span>
                    </div>
                    <div className="flex items-start gap-3 text-slate-300">
                      <GraduationCap className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-white">Degree:</strong> {personalInfo.degree}
                      </span>
                    </div>
                    <div className="flex items-start gap-3 text-slate-300">
                      <Building2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-white">College:</strong> {personalInfo.college}
                      </span>
                    </div>
                    <div className="flex items-start gap-3 text-slate-300">
                      <MapPin className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-white">Location:</strong> {personalInfo.location}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* Right Animated Narrative */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 glass-panel rounded-3xl p-7 sm:p-10 space-y-6"
          >
            <div className="inline-flex items-center gap-2 font-mono text-xs text-cyan-400">
              <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
              <span>profile_overview.json</span>
            </div>

            {personalInfo.aboutParagraphs.map((para, idx) => (
              <p key={idx} className="text-base sm:text-lg text-slate-300 leading-relaxed">
                {para}
              </p>
            ))}

            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white/5 border border-cyan-500/20 p-4">
                <p className="font-mono text-xs text-cyan-400 uppercase tracking-wider">
                  Focus Area
                </p>
                <p className="text-white font-semibold mt-1">
                  Full Stack &amp; Backend Engineering
                </p>
              </div>
              <div className="rounded-2xl bg-white/5 border border-purple-500/20 p-4">
                <p className="font-mono text-xs text-purple-400 uppercase tracking-wider">
                  Current Status
                </p>
                <p className="text-white font-semibold mt-1">
                  B.Tech Computer Engineering Student
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
