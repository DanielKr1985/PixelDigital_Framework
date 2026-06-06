import { useState, useEffect, useCallback } from 'react';
import { ChevronRight, ChevronLeft, Quote } from 'lucide-react';
import { testimonials } from '../data/testimonials';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

function StarRating({ count = 5 }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 text-amber-400 fill-amber-400" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [animating, setAnimating] = useState(false);
  const [sectionRef, isVisible] = useIntersectionObserver();

  const total = testimonials.length;

  const goTo = useCallback(
    (index) => {
      if (animating) return;
      setAnimating(true);
      setTimeout(() => {
        setCurrent((index + total) % total);
        setAnimating(false);
      }, 250);
    },
    [animating, total]
  );

  const next = () => goTo(current + 1);
  const prev = () => goTo(current - 1);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => goTo(current + 1), 5500);
    return () => clearInterval(timer);
  }, [current, paused, goTo]);

  const t = testimonials[current];

  return (
    <section
      id="testimonials"
      className="py-20 lg:py-32 bg-[#0A0F1E]"
      ref={sectionRef}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="section-tag">המלצות לקוחות</div>
          <h2 className="section-title mb-4">מה הלקוחות אומרים</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            הלקוחות שלנו הם השגרירים הטובים ביותר שלנו. הנה מה שיש להם לומר.
          </p>
        </div>

        {/* Main carousel */}
        <div
          className={`max-w-3xl mx-auto transition-all duration-700 delay-100 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div
            className={`card-surface p-8 lg:p-12 relative transition-opacity duration-250 ${
              animating ? 'opacity-0' : 'opacity-100'
            }`}
          >
            {/* Quote icon */}
            <div className="absolute top-8 left-8 text-indigo-500/20">
              <Quote className="w-12 h-12 fill-current" />
            </div>

            {/* Stars */}
            <div className="mb-6">
              <StarRating count={t.rating} />
            </div>

            {/* Quote text */}
            <blockquote className="text-white text-lg lg:text-xl leading-relaxed font-medium mb-8">
              "{t.quote}"
            </blockquote>

            {/* Author */}
            <div className="flex items-center gap-4">
              <div
                className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.avatarGradient} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}
              >
                {t.avatar}
              </div>
              <div>
                <div className="text-white font-bold">{t.name}</div>
                <div className="text-slate-400 text-sm">
                  {t.role} · {t.company}
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between mt-8">
            {/* Prev / Next (RTL: prev = חזרה = right arrow, next = קדימה = left arrow) */}
            <div className="flex gap-2">
              <button
                onClick={next}
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:bg-indigo-500/20 hover:border-indigo-500/30 text-slate-400 hover:text-white transition-all duration-200 flex items-center justify-center"
                aria-label="הבא"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <button
                onClick={prev}
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:bg-indigo-500/20 hover:border-indigo-500/30 text-slate-400 hover:text-white transition-all duration-200 flex items-center justify-center"
                aria-label="הקודם"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            </div>

            {/* Dot indicators */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`transition-all duration-300 rounded-full ${
                    i === current
                      ? 'w-6 h-2 bg-indigo-500'
                      : 'w-2 h-2 bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`עבור לביקורת ${i + 1}`}
                />
              ))}
            </div>

            {/* Counter */}
            <div className="text-sm text-slate-500 tabular-nums">
              {current + 1} / {total}
            </div>
          </div>
        </div>

        {/* Bottom avatar row — all clients */}
        <div
          className={`flex flex-wrap items-center justify-center gap-4 mt-16 transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {testimonials.map((t, i) => (
            <button
              key={t.id}
              onClick={() => goTo(i)}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-xl border transition-all duration-200 ${
                i === current
                  ? 'bg-indigo-500/10 border-indigo-500/30 shadow-lg shadow-indigo-500/10'
                  : 'bg-white/3 border-white/8 hover:bg-white/5 hover:border-white/15'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full bg-gradient-to-br ${t.avatarGradient} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}
              >
                {t.avatar}
              </div>
              <div className="text-right">
                <div className="text-xs font-semibold text-white">{t.name}</div>
                <div className="text-xs text-slate-500">{t.company}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
