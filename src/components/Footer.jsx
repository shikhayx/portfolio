import { ArrowUp, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { personalInfo } from '../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#03050c] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <p className="text-sm font-bold text-white">
            Shikha Yadav <span className="text-slate-600 font-normal">|</span>{' '}
            <span className="text-cyan-400 font-medium">
              Computer Engineering Student
            </span>
          </p>
          <p className="text-xs text-slate-400 mt-1">
            &copy; {CURRENT_YEAR} Shikha Yadav. Built with React, Three.js, Tailwind CSS &amp; Framer Motion.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2 rounded-xl border border-white/10 text-slate-300 hover:text-cyan-400 hover:border-cyan-400/40 transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2 rounded-xl border border-white/10 text-slate-300 hover:text-purple-400 hover:border-purple-400/40 transition-colors"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            aria-label="Email"
            className="p-2 rounded-xl border border-white/10 text-slate-300 hover:text-cyan-400 hover:border-cyan-400/40 transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
          <a
            href="#hero"
            aria-label="Back to top"
            className="ml-2 p-2 rounded-xl bg-white/10 text-white hover:bg-cyan-500 transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
