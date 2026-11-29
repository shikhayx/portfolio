import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Eye, FileText, Info } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { personalInfo } from '../data/portfolioData';

export default function Resume() {
  const [pdfMissingNotice, setPdfMissingNotice] = useState(false);

  const checkAndHandlePdf = async (e) => {
    try {
      const res = await fetch(personalInfo.resumePath, { method: 'HEAD' });
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || contentType.includes('text/html')) {
        e.preventDefault();
        setPdfMissingNotice(true);
        setTimeout(() => setPdfMissingNotice(false), 5000);
      }
    } catch {
      e.preventDefault();
      setPdfMissingNotice(true);
      setTimeout(() => setPdfMissingNotice(false), 5000);
    }
  };

  return (
    <section
      id="resume"
      className="py-24 bg-[#03050c] border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Resume"
          title="Curriculum Vitae"
          subtitle="View or download my resume PDF for a complete overview of my education, skills, and projects."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="glass-panel rounded-3xl p-6 sm:p-10"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center text-white shadow-[0_0_25px_rgba(34,211,238,0.3)] shrink-0">
                <FileText className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">
                  Shikha Yadav — Resume
                </h3>
                <p className="text-sm text-slate-400 mt-0.5">
                  B.Tech Computer Engineering &bull; Full Stack Developer
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={personalInfo.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                onClick={checkAndHandlePdf}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border border-cyan-400/35 bg-[#080d1e]/75 text-slate-100 hover:border-cyan-400 hover:bg-cyan-500/10 transition-all"
              >
                <Eye className="w-4 h-4 text-cyan-400" />
                View Resume
              </a>

              <a
                href={personalInfo.resumePath}
                download="Shikha_Yadav_Resume.pdf"
                onClick={checkAndHandlePdf}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-[0_0_25px_rgba(34,211,238,0.25)] hover:opacity-95 transition-all"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>
            </div>
          </div>

          {pdfMissingNotice && (
            <div className="mt-6 flex items-start gap-3 p-4 rounded-xl bg-amber-500/10 border border-amber-400/30 text-sm text-amber-200">
              <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
              <span>
                Place your PDF file at{' '}
                <code className="font-mono font-semibold text-white">public/Shikha_Yadav_Resume.pdf</code>{' '}
                to enable direct viewing and downloading.
              </span>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
