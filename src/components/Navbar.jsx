import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

const navLinks = [
  { label: 'Home', type: 'home', target: 'hero' },
  { label: 'About', type: 'section', target: 'about' },
  { label: 'Skills', type: 'section', target: 'skills' },
  { label: 'Projects', type: 'section', target: 'projects' },
  { label: 'Achievements', type: 'route', target: '/achievements' },
  { label: 'Education', type: 'section', target: 'education' },
  { label: 'Contact', type: 'section', target: 'contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const location = useLocation();
  const navigate = useNavigate();

  const isAchievementsPage = location.pathname === '/achievements';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (isAchievementsPage) {
      return;
    }

    const sectionIds = ['hero', 'about', 'skills', 'projects', 'education', 'contact'];
    const observers = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: '-35% 0px -50% 0px' }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, [isAchievementsPage]);

  const handleNavClick = (item) => {
    setMobileOpen(false);

    if (item.type === 'route') {
      navigate(item.target);
      return;
    }

    if (item.type === 'home') {
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 80);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    // Section scroll (works from any route)
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(item.target)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById(item.target)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isItemActive = (item) => {
    if (item.type === 'route') return isAchievementsPage;
    if (isAchievementsPage) return false;
    return activeSection === item.target;
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#03050c]/85 backdrop-blur-xl border-b border-cyan-500/15 shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
          : 'bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between"
      >
        <button
          type="button"
          onClick={() => handleNavClick(navLinks[0])}
          className="group inline-flex items-center gap-2.5 font-bold text-lg tracking-tight text-white cursor-pointer"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 text-white font-mono text-sm font-bold shadow-[0_0_20px_rgba(34,211,238,0.35)] group-hover:scale-105 transition-transform">
            SY
          </span>
          <span className="tracking-wide">
            SHIKHA<span className="text-cyan-400">.</span>
          </span>
        </button>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((item) => {
            const active = isItemActive(item);
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item)}
                className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                  active
                    ? 'text-cyan-300 bg-cyan-500/10 border border-cyan-500/25'
                    : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => handleNavClick(navLinks[6])}
            className="hidden sm:inline-flex items-center px-4 py-2 rounded-xl text-xs font-mono font-semibold uppercase tracking-wider bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-[0_0_20px_rgba(34,211,238,0.3)] hover:shadow-[0_0_28px_rgba(168,85,247,0.45)] transition-all cursor-pointer"
          >
            Connect
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 rounded-xl border border-white/10 bg-white/5 text-slate-200 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-[#060918]/95 backdrop-blur-xl border-b border-cyan-500/20"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((item) => {
                const active = isItemActive(item);
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleNavClick(item)}
                    className={`text-left px-3 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? 'text-cyan-300 bg-cyan-500/10'
                        : 'text-slate-300 hover:bg-white/5'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
