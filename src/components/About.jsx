import { Target, Lightbulb, Users, Award, CheckCircle2, ArrowLeft } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const values = [
  {
    icon: Target,
    title: 'תוצאות מדידות',
    desc: 'כל פרויקט מגיע עם יעדים ברורים ו-KPI מוגדרים. אנחנו לא עוצרים עד שהמספרים מדברים.',
    color: 'text-indigo-400',
    bg: 'bg-indigo-500/10',
    border: 'border-indigo-500/20',
  },
  {
    icon: Lightbulb,
    title: 'חדשנות ייחודית',
    desc: 'כל פרויקט מקבל גישה מותאמת. אנחנו לא עובדים עם תבניות — הכל נבנה מאפס בשבילך.',
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/10',
    border: 'border-yellow-500/20',
  },
  {
    icon: Users,
    title: 'שותפות אמיתית',
    desc: 'אתה לא לקוח, אתה שותף. אנחנו מלווים אותך מהרעיון הראשון ועד לאחר ההשקה.',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
  },
  {
    icon: Award,
    title: 'מצוינות ללא פשרות',
    desc: 'פרפקציוניסטים בנשמה. כל שורת קוד, כל פיקסל — נבדקים עד שהתוצאה מדהימה.',
    color: 'text-rose-400',
    bg: 'bg-rose-500/10',
    border: 'border-rose-500/20',
  },
];

const whyUs = [
  'פיתוח עם טכנולוגיות הכי מתקדמות',
  'עיצוב UI/UX מקצועי ומותאם אישית לעסק שלך',
  'ביצועים מהירים — 90+ בציון PageSpeed',
  'תמיכה מלאה בעברית ו-RTL מהיום הראשון',
  'אחריות ותמיכה טכנית לאחר ההשקה',
  'עמידה בלוחות זמנים ובמסגרת התקציב',
];

export default function About() {
  const [sectionRef, isVisible] = useIntersectionObserver();

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="about" className="py-20 lg:py-32 bg-[#060B18]" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="section-tag">אודות פיקסל דיגיטל</div>
          <h2 className="section-title mb-4">הסיפור שלנו בקצרה</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            מתוך תשוקה ליצור חוויות דיגיטליות שלא רק נראות טוב — אלא גם מביאות תוצאות עסקיות אמיתיות.
          </p>
        </div>

        {/* Story + Why Us */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 mb-20 items-start">

          {/* Story */}
          <div
            className={`transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="relative">
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-indigo-500/5 rounded-2xl border border-indigo-500/10 -z-10" />
              <div className="card-surface p-8">
                <p className="text-slate-300 leading-relaxed mb-5 text-base lg:text-lg">
                  פיקסל דיגיטל היא סוכנות פיתוח ועיצוב דיגיטל ישראלית שמתמחה בבניית אתרים,
                  חנויות אונליין ואפליקציות שממירות מבקרים ללקוחות משלמים.
                </p>
                <button
                  onClick={() => scrollTo('contact')}
                  className="mt-8 inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-semibold transition-colors group"
                >
                  דברו איתנו
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>

          {/* Why Us checklist */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h3 className="text-2xl font-bold text-white mb-6">למה לבחור בפיקסל דיגיטל?</h3>
            <div className="space-y-3">
              {whyUs.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 card-surface p-4 hover:border-indigo-500/20 transition-colors duration-200"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                  <span className="text-slate-300 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Values grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {values.map((v, i) => {
            const Icon = v.icon;
            return (
              <div
                key={v.title}
                className={`${v.bg} border ${v.border} rounded-2xl p-6 hover:scale-105 cursor-default
                  transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${200 + i * 80}ms` }}
              >
                <div className={`inline-flex items-center justify-center w-11 h-11 ${v.bg} rounded-xl mb-4 border ${v.border}`}>
                  <Icon className={`w-5 h-5 ${v.color}`} />
                </div>
                <h4 className="text-white font-bold mb-2 text-sm lg:text-base">{v.title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{v.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
