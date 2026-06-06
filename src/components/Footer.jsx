import { Facebook, Heart } from 'lucide-react';

const quickLinks = [
  { label: 'בית', href: 'home' },
  { label: 'אודות', href: 'about' },
  { label: 'שירותים', href: 'services' },
  { label: 'תיק עבודות', href: 'portfolio' },
  { label: 'המלצות', href: 'testimonials' },
  { label: 'מחירים', href: 'pricing' },
  { label: 'צור קשר', href: 'contact' },
];

const serviceLinks = [
  'עיצוב UI/UX',
  'פיתוח אתרים',
  'חנויות אונליין',
  'תחזוקה ותמיכה',
  'אופטימיזציית SEO',
];

const socials = [
  { icon: Facebook, label: 'Facebook', href: 'https://www.facebook.com/share/1JvCYguquX/' },
];


export default function Footer() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#030712] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main footer grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 py-16">

          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="grid grid-cols-2 gap-[3px] w-6 h-6 flex-shrink-0">
                <div className="bg-indigo-500 rounded-[2px]" />
                <div className="bg-purple-500 rounded-[2px]" />
                <div className="bg-cyan-500 rounded-[2px]" />
                <div className="bg-indigo-400 rounded-[2px]" />
              </div>
              <span className="text-base font-black">
                <span className="text-white">פיקסל</span>
                <span className="text-indigo-400">דיגיטל</span>
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              סוכנות פיתוח ועיצוב דיגיטל ישראלית. בונים אתרים שמוכרים, חוויות שזוכרים.
            </p>
            {/* Socials */}
            <div className="flex gap-2">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 bg-white/5 border border-white/8 rounded-lg flex items-center justify-center text-slate-500 hover:text-white hover:bg-indigo-500/15 hover:border-indigo-500/30 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-bold text-sm mb-5">ניווט מהיר</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-slate-500 hover:text-indigo-400 text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-sm mb-5">שירותים</h4>
            <ul className="space-y-3">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <button
                    onClick={() => scrollTo('services')}
                    className="text-slate-500 hover:text-indigo-400 text-sm transition-colors duration-200"
                  >
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="text-white font-bold text-sm mb-5">צרו קשר</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:pixeldigitalisrael@gmail.com"
                  className="text-slate-500 hover:text-indigo-400 text-sm transition-colors duration-200"
                  dir="ltr"
                >
                  pixeldigitalisrael@gmail.com
                </a>
              </li>
              <li>
                <button
                  onClick={() => scrollTo('contact')}
                  className="mt-2 inline-flex items-center gap-1.5 bg-indigo-600/20 border border-indigo-500/30 text-indigo-400 hover:bg-indigo-600/30 text-xs font-semibold px-3.5 py-2 rounded-lg transition-all duration-200"
                >
                  שלח פנייה
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-600 text-xs">
            © {year} פיקסל דיגיטל. כל הזכויות שמורות.
          </p>
          <p className="text-slate-700 text-xs flex items-center gap-1">
            נבנה עם <Heart className="w-3 h-3 text-rose-500 fill-rose-500" /> בישראל
          </p>
          <div className="flex gap-4">
            <button className="text-slate-600 hover:text-slate-400 text-xs transition-colors">
              מדיניות פרטיות
            </button>
            <button className="text-slate-600 hover:text-slate-400 text-xs transition-colors">
              תנאי שימוש
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
