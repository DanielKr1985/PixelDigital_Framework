import { useState } from 'react';
import { ExternalLink, ArrowLeft } from 'lucide-react';
import { projects, categories } from '../data/portfolio';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

function BrowserMockup({ gradient, image }) {
  return (
    <div className={`relative h-52 ${image ? 'bg-slate-900' : `bg-gradient-to-br ${gradient}`} overflow-hidden`}>
      {/* Browser chrome */}
      <div className="absolute top-0 inset-x-0 bg-black/50 px-3 py-2.5 flex items-center gap-1.5 z-10">
        <div className="w-2.5 h-2.5 rounded-full bg-rose-400/90" />
        <div className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
        <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
        <div className="flex-1 bg-white/20 rounded h-4 mx-2 flex items-center px-2">
          <div className="w-2/3 h-2 bg-white/30 rounded-sm" />
        </div>
      </div>

      {image ? (
        /* Real screenshot */
        <img
          src={image}
          alt="project screenshot"
          className="absolute inset-x-0 top-9 bottom-0 w-full h-[calc(100%-2.25rem)] object-cover object-top"
        />
      ) : (
        <>
          {/* Page content simulation */}
          <div className="absolute inset-x-0 top-11 bottom-0 p-3 space-y-2.5">
            {/* Navbar */}
            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                <div className="w-8 h-1.5 bg-white/25 rounded-sm" />
                <div className="w-8 h-1.5 bg-white/20 rounded-sm" />
                <div className="w-8 h-1.5 bg-white/20 rounded-sm" />
              </div>
              <div className="w-10 h-2.5 bg-white/35 rounded" />
            </div>

            {/* Hero text */}
            <div className="pt-1">
              <div className="w-3/4 h-3.5 bg-white/50 rounded mb-1.5" />
              <div className="w-1/2 h-2 bg-white/30 rounded mb-3" />
              <div className="w-20 h-6 bg-white/35 rounded-lg" />
            </div>

            {/* Content cards */}
            <div className="grid grid-cols-3 gap-2 pt-1">
              <div className="h-10 bg-white/10 rounded-lg border border-white/10" />
              <div className="h-10 bg-white/15 rounded-lg border border-white/10" />
              <div className="h-10 bg-white/10 rounded-lg border border-white/10" />
            </div>
          </div>

          {/* Shimmer overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </>
      )}
    </div>
  );
}

export default function Portfolio() {
  const [active, setActive] = useState('all');
  const [sectionRef, isVisible] = useIntersectionObserver();

  const filtered =
    active === 'all' ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="portfolio" className="py-20 lg:py-32 bg-[#060B18]" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div
          className={`text-center mb-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="section-tag">תיק העבודות שלנו</div>
          <h2 className="section-title mb-4">פרויקטים שאנחנו גאים בהם</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            כל פרויקט הוא סיפור הצלחה אחר. הנה כמה דוגמאות לעבודות שביצענו לאחרונה.
          </p>
        </div>

        {/* Filter tabs */}
        <div
          className={`flex flex-wrap justify-center gap-2 mb-10 transition-all duration-700 delay-100 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                active === cat.id
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25'
                  : 'bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects grid */}
        <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {filtered.map((project, i) => (
            <div
              key={project.id}
              className={`group card-surface overflow-hidden hover:border-white/15 hover:-translate-y-1
                transition-all duration-300 hover:shadow-2xl hover:shadow-black/40
                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
                ${project.link && project.link !== '#' ? 'cursor-pointer' : ''}`}
              style={{ transitionDelay: `${150 + i * 70}ms` }}
              onClick={() => {
                if (project.link && project.link !== '#') {
                  window.open(project.link, '_blank', 'noopener,noreferrer');
                }
              }}
            >
              {/* Browser mockup image */}
              <div className="relative overflow-hidden">
                <BrowserMockup gradient={project.gradient} image={project.image} />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-white text-[#060B18] font-bold px-5 py-2.5 rounded-xl text-sm hover:bg-slate-100 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    צפה בפרויקט
                  </a>
                </div>
              </div>

              {/* Card body */}
              <div className="p-5">
                {/* Category badge */}
                <span
                  className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full mb-3 border ${project.bgAccent} ${project.accentColor}`}
                >
                  {categories.find((c) => c.id === project.category)?.label}
                </span>

                <h3 className="text-white font-bold text-base mb-1">{project.nameHe}</h3>
                <p className="text-xs text-slate-500 mb-3">{project.nameEn}</p>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">{project.description}</p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2 py-0.5 bg-white/5 border border-white/10 rounded text-slate-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Link button */}
                {project.link && project.link !== '#' ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    צפה בפרויקט
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 text-sm text-slate-600 cursor-default">
                    בקרוב
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className={`text-center mt-12 transition-all duration-700 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-slate-400 mb-5">רוצים לראות עוד? בואו נדבר על הפרויקט שלכם.</p>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 btn-primary"
          >
            בואו נבנה משהו מדהים
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
