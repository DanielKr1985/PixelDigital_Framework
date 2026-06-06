import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { href: 'home', label: 'בית' },
  { href: 'about', label: 'אודות' },
  { href: 'services', label: 'שירותים' },
  { href: 'portfolio', label: 'תיק עבודות' },
  { href: 'testimonials', label: 'המלצות' },
  { href: 'pricing', label: 'מחירים' },
  { href: 'contact', label: 'צור קשר' },
];


export default function Header({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const scrollTo = (id) => {
    setMobileOpen(false);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, mobileOpen ? 300 : 0);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#060B18]/95 backdrop-blur-xl border-b border-white/5 shadow-2xl shadow-black/40'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16 lg:h-20">

            {/* Logo — first child = right side in RTL */}
            <button
              onClick={() => scrollTo('home')}
              className="flex items-center gap-2.5 group flex-shrink-0"
            >
              <div className="grid grid-cols-2 gap-[3px] w-7 h-7 flex-shrink-0">
                <div className="bg-indigo-500 rounded-[3px]" />
                <div className="bg-purple-500 rounded-[3px]" />
                <div className="bg-cyan-500 rounded-[3px]" />
                <div className="bg-indigo-400 rounded-[3px]" />
              </div>
              <span className="text-lg font-black tracking-tight">
                <span className="text-white">פיקסל</span>
                <span className="text-indigo-400">דיגיטל</span>
              </span>
            </button>

            {/* Desktop nav — centered */}
            <nav className="hidden lg:flex flex-1 justify-center items-center gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    activeSection === link.href
                      ? 'text-indigo-300'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {link.label}
                  {activeSection === link.href && (
                    <span className="absolute inset-x-2 bottom-0.5 h-0.5 bg-indigo-400 rounded-full" />
                  )}
                </button>
              ))}
            </nav>

            {/* CTA + hamburger — last child = left side in RTL */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => scrollTo('contact')}
                className="hidden lg:inline-flex items-center gap-2 bg-gradient-to-l from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-sm font-bold px-5 py-2.5 rounded-xl transition-all duration-300 shadow-lg shadow-indigo-500/20 hover:-translate-y-px"
              >
                קבל הצעה חינם
              </button>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2 text-slate-400 hover:text-white transition-colors rounded-lg hover:bg-white/5"
                aria-label="תפריט"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
          mobileOpen ? 'visible' : 'invisible'
        }`}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${
            mobileOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setMobileOpen(false)}
        />

        {/* Panel slides down */}
        <div
          className={`absolute top-16 inset-x-0 bg-[#0D1526] border-b border-white/10 transition-all duration-300 ${
            mobileOpen ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'
          }`}
        >
          <nav className="flex flex-col gap-1 p-4">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className={`px-4 py-3 rounded-xl text-right text-sm font-medium transition-all duration-200 ${
                  activeSection === link.href
                    ? 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/20'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {link.label}
              </button>
            ))}
            <div className="border-t border-white/10 mt-2 pt-4">
              <button
                onClick={() => scrollTo('contact')}
                className="w-full bg-gradient-to-l from-indigo-600 to-purple-600 text-white font-bold py-3 rounded-xl text-sm hover:from-indigo-500 hover:to-purple-500 transition-all"
              >
                קבל הצעה חינם
              </button>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}
