import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Code2, Palette, TrendingUp, Sparkles } from 'lucide-react';

const stats = [
  { value: 120, suffix: '+', label: 'פרויקטים הושלמו' },
  { value: 5, suffix: '+', label: 'שנות ניסיון' },
  { value: 98, suffix: '%', label: 'לקוחות מרוצים' },
  { value: 40, suffix: '+', label: 'לקוחות פעילים' },
];

function AnimatedCounter({ value, suffix }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const duration = 2000;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(value * eased));
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [started, value]);

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
}

const pills = [
  { icon: Code2, label: 'פיתוח מתקדם' },
  { icon: Palette, label: 'עיצוב UI/UX' },
  { icon: TrendingUp, label: 'הגדלת המרות' },
];

export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#060B18]"
    >
      {/* Gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-48 -right-48 w-[700px] h-[700px] rounded-full bg-indigo-600/10 blur-[128px] animate-float" />
        <div className="absolute -bottom-48 -left-48 w-[600px] h-[600px] rounded-full bg-purple-600/8 blur-[100px] animate-float-delayed" />
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] rounded-full bg-cyan-500/5 blur-[80px] animate-float-slow" />
      </div>

      {/* Dot grid */}
      <div className="absolute inset-0 dot-pattern opacity-40 pointer-events-none" />

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="max-w-4xl mx-auto text-center">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/25 rounded-full px-4 py-2 mb-8 text-sm font-semibold text-indigo-300 animate-fade-in">
            <Sparkles className="w-4 h-4" />
            סוכנות דיגיטל מובילה בישראל
          </div>

          {/* Headline */}
          <h1
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[1.1] mb-6"
            style={{ animationDelay: '0.1s' }}
          >
            <span className="text-white">אנחנו בונים</span>
            <br />
            <span className="gradient-text">אתרים שמוכרים</span>
          </h1>

          {/* Sub-headline */}
          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            פיקסל דיגיטל מתמחה בבניית חוויות דיגיטליות מרשימות שממירות מבקרים ללקוחות.
            <br className="hidden sm:block" />
            עיצוב מנצח + טכנולוגיה מתקדמת = עסק שגדל.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <button
              onClick={() => scrollTo('contact')}
              className="group inline-flex items-center gap-2.5 btn-primary text-base"
            >
              בואו נדבר
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => scrollTo('portfolio')}
              className="btn-secondary text-base"
            >
              תיק העבודות שלנו
            </button>
          </div>

          {/* Feature pills */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {pills.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm font-medium text-slate-300 hover:border-indigo-500/30 hover:bg-indigo-500/5 transition-all duration-200"
              >
                <Icon className="w-4 h-4 text-indigo-400" />
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="relative z-10 mt-auto border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-1 tabular-nums">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-xs sm:text-sm text-slate-400 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-40 animate-bounce-subtle">
        <div className="w-px h-10 bg-gradient-to-b from-transparent via-slate-400 to-transparent" />
        <div className="w-1 h-1 rounded-full bg-slate-400" />
      </div>
    </section>
  );
}
