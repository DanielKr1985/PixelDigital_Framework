import { Code2, Layers, ShoppingCart, Shield, Search } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const services = [
  {
    icon: Layers,
    title: 'עיצוב UI/UX',
    desc: 'חוויית משתמש מושלמת שמובילה לפעולה. מחקר משתמשים, מפת מסע לקוח, Wireframe ועיצוב פיקסל-פרפקט.',
    tags: ['Figma', 'Prototyping', 'Design System'],
    color: 'text-pink-400',
    bg: 'bg-pink-500/10',
    border: 'border-pink-500/20',
    hoverBorder: 'hover:border-pink-500/40',
    glow: 'hover:shadow-pink-500/10',
  },
  {
    icon: Code2,
    title: 'פיתוח אתרים',
    desc: 'קוד נקי, מהיר ומאובטח. אנחנו בונים אתרים מתקדמים שמותאמים לכל מכשיר ועומדים בכל תנאי.',
    tags: ['React', 'Next.js', 'Node.js'],
    color: 'text-indigo-400',
    bg: 'bg-indigo-500/10',
    border: 'border-indigo-500/20',
    hoverBorder: 'hover:border-indigo-500/40',
    glow: 'hover:shadow-indigo-500/10',
  },
  {
    icon: ShoppingCart,
    title: 'חנויות אונליין',
    desc: 'חנויות E-commerce מלאות עם ניהול מלאי, סליקת אשראי, אזור אדמין ואינטגרציות לפלטפורמות מובילות.',
    tags: ['WooCommerce', 'Shopify', 'Stripe'],
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
    hoverBorder: 'hover:border-emerald-500/40',
    glow: 'hover:shadow-emerald-500/10',
  },
  {
    icon: Shield,
    title: 'תחזוקה ותמיכה',
    desc: 'לא עוזבים אחרי השקה. עדכוני אבטחה, ניטור ביצועים, גיבויים ותמיכה טכנית שוטפת.',
    tags: ['24/7 Monitoring', 'Security', 'Backups'],
    color: 'text-orange-400',
    bg: 'bg-orange-500/10',
    border: 'border-orange-500/20',
    hoverBorder: 'hover:border-orange-500/40',
    glow: 'hover:shadow-orange-500/10',
  },
  {
    icon: Search,
    title: 'אופטימיזציית SEO',
    desc: 'כל אתר שאנחנו בונים מגיע מותאם מלא לגוגל — מטא תגים, Schema, מהירות טעינה, קישורים פנימיים ו-Sitemap. הלקוחות שלך ימצאו אותך לפני המתחרים.',
    tags: ['Google Search', 'Schema Markup', 'Core Web Vitals'],
    color: 'text-amber-400',
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/20',
    hoverBorder: 'hover:border-amber-500/40',
    glow: 'hover:shadow-amber-500/10',
  },
];

export default function Services() {
  const [sectionRef, isVisible] = useIntersectionObserver();

  return (
    <section id="services" className="py-20 lg:py-32 bg-[#0A0F1E]" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="section-tag">השירותים שלנו</div>
          <h2 className="section-title mb-4">מה אנחנו עושים</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            מחשיבה אסטרטגית ועד להשקה — אנחנו מלווים אותך בכל שלב של המסע הדיגיטלי.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className={`group card-surface p-7 ${service.hoverBorder} hover:shadow-xl ${service.glow}
                  transition-all duration-300 cursor-default
                  ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                {/* Icon */}
                <div
                  className={`inline-flex items-center justify-center w-12 h-12 ${service.bg} border ${service.border}
                    rounded-xl mb-5 group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className={`w-6 h-6 ${service.color}`} />
                </div>

                {/* Text */}
                <h3 className="text-white font-bold text-lg mb-3">{service.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-5">{service.desc}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`text-xs px-2.5 py-1 rounded-full ${service.bg} border ${service.border} ${service.color} font-medium`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
