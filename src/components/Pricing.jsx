import { Check } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const WA_LINK = 'https://wa.me/972552811851?text=%D7%A9%D7%9C%D7%95%D7%9D%2C%20%D7%90%D7%A0%D7%99%20%D7%9E%D7%A2%D7%95%D7%A0%D7%99%D7%99%D7%9F%2F%D7%AA%20%D7%9C%D7%A9%D7%9E%D7%95%D7%A2%20%D7%A2%D7%95%D7%93%20%D7%A2%D7%9C%20%D7%94%D7%A9%D7%99%D7%A8%D7%95%D7%AA%D7%99%D7%9D%20%D7%A9%D7%9C%D7%9B%D7%9D';

const plans = [
  {
    name: 'דף נחיתה / תדמית / שיווקי',
    price: '₪1,500',
    gradient: 'from-indigo-600 via-purple-600 to-pink-600',
    border: 'border-indigo-500/30',
    hoverBorder: 'hover:border-indigo-500/60',
    glow: 'shadow-indigo-500/10',
    badge: 'הכי פופולרי',
    badgeColor: 'bg-indigo-500',
    features: [
      'עיצוב מקצועי ומותאם אישית',
      'מותאם לנייד ולכל מסך',
      'טופס יצירת קשר',
      'אופטימיזציית SEO',
      'תמיכה בקישוריות WhatsApp · Facebook · Waze',
      'הוסטינג + דומיין לשנה',
      'תמיכה טכנית לשנה',
    ],
  },
  {
    name: 'חנות אינטרנטית / E-Commerce',
    price: '₪4,000',
    gradient: 'from-emerald-600 via-teal-600 to-cyan-600',
    border: 'border-emerald-500/30',
    hoverBorder: 'hover:border-emerald-500/60',
    glow: 'shadow-emerald-500/10',
    badge: 'מלא ומקיף',
    badgeColor: 'bg-emerald-500',
    features: [
      'עיצוב חנות מקצועי ומותאם',
      'ניהול מלאי ומוצרים',
      'סליקת אשראי מאובטחת',
      'אזור ניהול (Admin)',
      'אופטימיזציית SEO',
      'תמיכה בקישוריות WhatsApp · Facebook · Waze',
      'הוסטינג + דומיין לשנה',
      'תמיכה טכנית לשנה',
    ],
  },
];

export default function Pricing() {
  const [sectionRef, isVisible] = useIntersectionObserver();

  return (
    <section id="pricing" className="py-20 lg:py-32 bg-[#060B18]" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="section-tag">מחירים</div>
          <h2 className="section-title mb-4">הצעות שמתאימות לכל עסק</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            שקיפות מלאה — ללא הפתעות. כל פרויקט כולל הוסטינג, דומיין ותמיכה לשנה.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`relative card-surface ${plan.hoverBorder} hover:shadow-2xl ${plan.glow}
                transition-all duration-300 overflow-hidden
                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              {/* Gradient banner */}
              <div className={`h-2 bg-gradient-to-l ${plan.gradient}`} />

              {/* Badge */}
              <div className="px-7 pt-6 pb-1 flex items-start justify-between">
                <span className={`text-xs font-bold px-3 py-1 rounded-full text-white ${plan.badgeColor}`}>
                  {plan.badge}
                </span>
              </div>

              <div className="px-7 pb-7">
                {/* Name + Price */}
                <h3 className="text-white font-bold text-xl mb-2 leading-snug">{plan.name}</h3>
                <div className="flex items-baseline gap-2 mb-6">
                  <span className={`text-4xl font-black bg-gradient-to-l ${plan.gradient} bg-clip-text text-transparent`}>
                    {plan.price}
                  </span>
                  <span className="text-slate-500 text-sm">חד פעמי</span>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-300 text-sm leading-relaxed">{f}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl font-bold text-sm text-white
                    bg-gradient-to-l ${plan.gradient} hover:opacity-90 transition-opacity duration-200`}
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.553 4.122 1.523 5.855L.057 23.784a.5.5 0 00.608.63l6.008-1.453A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.907 0-3.692-.528-5.22-1.443l-.374-.222-3.878.938.999-3.791-.244-.389A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
                  </svg>
                  דברו איתנו בוואטסאפ
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Footnote */}
        <p
          className={`text-center text-slate-600 text-sm mt-10 transition-all duration-700 delay-300 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          * המחירים כוללים מע״מ · תוספות ושדרוגים זמינים לפי בקשה
        </p>
      </div>
    </section>
  );
}
