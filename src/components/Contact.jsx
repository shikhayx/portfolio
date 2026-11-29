import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, Check, Copy, Mail, MapPin, Send } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { personalInfo } from '../data/portfolioData';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [copied, setCopied] = useState(false);

  const web3FormsKey = import.meta.env.VITE_WEB3FORMS_KEY;

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!web3FormsKey) {
      setStatus({
        type: 'info',
        message: `Form submission backend is not configured yet. Please reach out directly via email (${personalInfo.email}), LinkedIn, or GitHub.`,
      });
      return;
    }

    setStatus({ type: 'loading', message: 'Sending message...' });

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setStatus({
          type: 'success',
          message: 'Message sent successfully! Thank you for reaching out.',
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        throw new Error(data.message || 'Submission failed');
      }
    } catch {
      setStatus({
        type: 'error',
        message: `Unable to send message right now. Please email ${personalInfo.email} directly.`,
      });
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#040712]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Get In Touch"
          subtitle="Connect with me via email, LinkedIn, or GitHub, or use the contact form when a submission backend is configured."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="glass-panel rounded-2xl p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-400/25 flex items-center justify-center text-cyan-400 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    Email
                  </p>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-sm font-semibold text-white hover:text-cyan-300 truncate block"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="p-2 rounded-xl border border-white/10 text-slate-300 hover:border-cyan-400/50 transition-colors cursor-pointer shrink-0"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            <div className="glass-panel rounded-2xl p-5 flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-purple-500/10 border border-purple-400/25 flex items-center justify-center text-purple-400 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  Location
                </p>
                <p className="text-sm font-semibold text-white">{personalInfo.location}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group glass-panel rounded-2xl p-5 hover:border-cyan-400/45 transition-all hover:-translate-y-0.5"
              >
                <GithubIcon className="w-6 h-6 text-slate-200 group-hover:text-cyan-400 transition-colors" />
                <p className="text-sm font-bold text-white mt-3">GitHub</p>
                <p className="text-xs text-slate-400 mt-0.5 font-mono">@shikhayx</p>
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group glass-panel rounded-2xl p-5 hover:border-purple-400/45 transition-all hover:-translate-y-0.5"
              >
                <LinkedinIcon className="w-6 h-6 text-slate-200 group-hover:text-purple-400 transition-colors" />
                <p className="text-sm font-bold text-white mt-3">LinkedIn</p>
                <p className="text-xs text-slate-400 mt-0.5 font-mono">Shikha Yadav</p>
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-8 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs font-mono font-semibold uppercase tracking-wider text-slate-400 mb-2"
                >
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-[#050814] text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-mono font-semibold uppercase tracking-wider text-slate-400 mb-2"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-[#050814] text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 text-sm"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="subject"
                className="block text-xs font-mono font-semibold uppercase tracking-wider text-slate-400 mb-2"
              >
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                required
                value={formData.subject}
                onChange={handleChange}
                placeholder="Subject"
                className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-[#050814] text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-xs font-mono font-semibold uppercase tracking-wider text-slate-400 mb-2"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message..."
                className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-[#050814] text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 text-sm resize-y"
              />
            </div>

            {status.type !== 'idle' && (
              <div
                className={`flex items-start gap-2.5 px-4 py-3 rounded-xl text-sm ${
                  status.type === 'success'
                    ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30'
                    : status.type === 'error'
                      ? 'bg-rose-500/10 text-rose-300 border border-rose-500/30'
                      : 'bg-cyan-500/10 text-cyan-200 border border-cyan-500/30'
                }`}
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{status.message}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status.type === 'loading'}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-[0_0_25px_rgba(34,211,238,0.25)] hover:opacity-95 transition-all cursor-pointer disabled:opacity-60"
            >
              <Send className="w-4 h-4" />
              {status.type === 'loading' ? 'Sending...' : 'Send Message'}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
