import { useState } from 'react';
import { Mail, Phone, Send, CheckCircle2, Facebook } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const contactInfo = [
  { icon: Phone, label: 'טלפון', value: '055-2811851', href: 'tel:0552811851' },
  { icon: Mail, label: 'אימייל', value: 'pixeldigitalisrael@gmail.com', href: 'mailto:pixeldigitalisrael@gmail.com' },
];

const socials = [
  { icon: Facebook, label: 'Facebook', href: 'https://www.facebook.com/share/1JvCYguquX/' },
];

const initialForm = { name: '', email: '', phone: '', message: '', terms: false };

function validate(form) {
  const errors = {};
  if (!form.name.trim() || form.name.trim().length < 2)
    errors.name = 'שם מלא הוא שדה חובה (לפחות 2 תווים)';
  if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    errors.email = 'כתובת אימייל לא תקינה';
  if (!form.phone.trim() || !/^0[0-9]{1,2}[-\s]?[0-9]{7}$/.test(form.phone.replace(/\s/g, '')))
    errors.phone = 'מספר טלפון ישראלי לא תקין (לדוגמה: 054-1234567)';
  if (!form.message.trim() || form.message.trim().length < 20)
    errors.message = 'ההודעה חייבת להכיל לפחות 20 תווים';
  if (!form.terms)
    errors.terms = 'יש לאשר את תנאי השימוש';
  return errors;
}

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [sectionRef, isVisible] = useIntersectionObserver();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('https://formspree.io/f/xvzyvkjp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          message: form.message,
        }),
      });
      if (!res.ok) throw new Error('שגיאה');
      setSuccess(true);
      setForm(initialForm);
      setErrors({});
    } catch {
      setErrors({ submit: 'שליחה נכשלה. אנא נסו שוב או שלחו מייל ישירות.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-32 bg-[#060B18]" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="section-tag">יצירת קשר</div>
          <h2 className="section-title mb-4">בואו נדבר על הפרויקט שלכם</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            מוכנים להתחיל? השאירו פרטים ונחזור אליכם תוך 24 שעות עם הצעת מחיר מותאמת.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16 items-start">

          {/* Form — 3 cols */}
          <div
            className={`lg:col-span-3 transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {success ? (
              <div className="card-surface p-10 text-center">
                <div className="w-16 h-16 bg-emerald-500/15 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto mb-5">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">תודה שפנית אלינו!</h3>
                <p className="text-slate-400 mb-6 leading-relaxed">
                  קיבלנו את הפנייה שלך ונחזור אליך בהקדם — בדרך כלל תוך 24 שעות עסקיות.
                </p>
                <button
                  onClick={() => setSuccess(false)}
                  className="text-indigo-400 hover:text-indigo-300 text-sm font-medium transition-colors"
                >
                  שלח פנייה נוספת
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="card-surface p-7 lg:p-8 space-y-5">
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">
                    שם מלא <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="ישראל ישראלי"
                    className={`form-input ${errors.name ? 'form-input-error' : ''}`}
                  />
                  {errors.name && <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>}
                </div>

                {/* Email + Phone row */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">
                      אימייל <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className={`form-input ${errors.email ? 'form-input-error' : ''}`}
                      dir="ltr"
                    />
                    {errors.email && <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">
                      טלפון <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="054-1234567"
                      className={`form-input ${errors.phone ? 'form-input-error' : ''}`}
                      dir="ltr"
                    />
                    {errors.phone && <p className="mt-1.5 text-xs text-rose-400">{errors.phone}</p>}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">
                    הודעה <span className="text-rose-400">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="ספרו לנו על הפרויקט שלכם — מה אתם צריכים, מה המטרה, ומה התקציב המשוער?"
                    className={`form-input resize-none ${errors.message ? 'form-input-error' : ''}`}
                  />
                  {errors.message && <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>}
                </div>

                {/* Terms checkbox */}
                <div>
                  <label className="flex items-start gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      name="terms"
                      checked={form.terms}
                      onChange={handleChange}
                      className="mt-0.5 w-4 h-4 rounded border border-white/20 bg-white/5 text-indigo-500 focus:ring-indigo-500/30 focus:ring-offset-0 cursor-pointer"
                    />
                    <span className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors leading-relaxed">
                      אני מסכים/ה ל
                      <button type="button" className="text-indigo-400 hover:underline mx-1">
                        תנאי השימוש
                      </button>
                      ול
                      <button type="button" className="text-indigo-400 hover:underline mx-1">
                        מדיניות הפרטיות
                      </button>
                    </span>
                  </label>
                  {errors.terms && <p className="mt-1.5 text-xs text-rose-400">{errors.terms}</p>}
                </div>

                {/* Submit error */}
                {errors.submit && (
                  <p className="text-sm text-rose-400 text-center">{errors.submit}</p>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                >
                  {submitting ? (
                    <>
                      <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      שולח...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      שלח פנייה
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Contact info — 2 cols */}
          <div
            className={`lg:col-span-2 space-y-6 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {/* Info cards */}
            {contactInfo.map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                className="flex items-center gap-4 card-surface p-5 hover:border-indigo-500/20 transition-all duration-200 group"
              >
                <div className="w-10 h-10 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-indigo-500/20 transition-colors">
                  <Icon className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 mb-0.5">{label}</div>
                  <div className="text-white text-sm font-medium">{value}</div>
                </div>
              </a>
            ))}

            {/* Social links */}
            <div className="card-surface p-5">
              <p className="text-sm font-medium text-slate-300 mb-4">עקבו אחרינו</p>
              <div className="flex gap-3">
                {socials.map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="w-10 h-10 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-indigo-500/15 hover:border-indigo-500/30 transition-all duration-200"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* CTA box */}
            <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600/20 to-purple-600/20 border border-indigo-500/20 rounded-2xl p-6">
              <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 rounded-full blur-2xl" />
              <h4 className="text-white font-bold mb-2 text-base">זמינים עכשיו לפרויקטים חדשים</h4>
              <p className="text-slate-400 text-sm leading-relaxed">
                זמן התגובה שלנו הוא פחות מ-24 שעות. נשמח לשמוע על הפרויקט שלכם!
              </p>
              <div className="flex items-center gap-2 mt-4">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-emerald-400 text-sm font-medium">זמינים לפרויקטים</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
