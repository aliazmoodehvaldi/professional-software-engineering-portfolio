import React, { useState } from 'react';

const BrandIcons: Record<string, React.ReactNode> = {
  linkedin: (
    <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  ),
  github: (
    <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  ),
};

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  return (
    <div className="mx-auto max-w-3xl px-4 relative z-10">
      <div className="rounded-3xl bg-surface-light/40 border border-slate-800 backdrop-blur-xl p-8 md:p-14 shadow-2xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">شروع همکاری</h2>
          <p className="text-slate-400 text-lg">
            برای بحث در مورد پروژه بعدی‌تان یا یک مشاوره فنی، فرم زیر را پر
            کنید.
          </p>
        </div>

        <form className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative group">
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={e =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="peer w-full rounded-xl bg-surface-dark border border-slate-700 px-4 py-3.5 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder-transparent text-right"
                placeholder="Name"
              />
              <label
                htmlFor="name"
                className="absolute right-4 top-3.5 text-slate-400 text-sm transition-all pointer-events-none peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:-top-6 peer-focus:text-xs peer-focus:text-primary peer-[:not(:placeholder-shown)]:-top-6 peer-[:not(:placeholder-shown)]:text-xs">
                نام و نام خانوادگی
              </label>
            </div>

            <div className="relative group">
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={e =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="peer w-full rounded-xl bg-surface-dark border border-slate-700 px-4 py-3.5 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder-transparent text-right"
                placeholder="Email"
              />
              <label
                htmlFor="email"
                className="absolute right-4 top-3.5 text-slate-400 text-sm transition-all pointer-events-none peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:-top-6 peer-focus:text-xs peer-focus:text-primary peer-[:not(:placeholder-shown)]:-top-6 peer-[:not(:placeholder-shown)]:text-xs">
                آدرس ایمیل
              </label>
            </div>
          </div>

          <div className="relative group">
            <textarea
              id="message"
              rows={5}
              value={formData.message}
              onChange={e =>
                setFormData({ ...formData, message: e.target.value })
              }
              className="peer w-full rounded-xl bg-surface-dark border border-slate-700 px-4 py-3.5 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder-transparent resize-none text-right"
              placeholder="Message"></textarea>
            <label
              htmlFor="message"
              className="absolute right-4 top-3.5 text-slate-400 text-sm transition-all pointer-events-none peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:-top-6 peer-focus:text-xs peer-focus:text-primary peer-[:not(:placeholder-shown)]:-top-6 peer-[:not(:placeholder-shown)]:text-xs">
              پیام شما...
            </label>
          </div>

          <button
            type="button"
            onClick={() => {
              const subject = encodeURIComponent(`پیام از ${formData.name}`);
              const body = encodeURIComponent(
                `با سلام،\n\n` +
                  `این پیام از طرف ${formData.name} ارسال شده است.\n` +
                  `ایمیل فرستنده: ${formData.email}\n\n` +
                  `متن پیام:\n${formData.message}\n\n` +
                  `با تشکر`,
              );
              window.location.href = `mailto:treeroot.ir@gmail.com?subject=${subject}&body=${body}`;
            }}
            className="group w-full rounded-xl bg-primary py-4 text-background-dark font-bold text-lg hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(13,185,242,0.3)] hover:shadow-[0_0_30px_rgba(13,185,242,0.5)] flex items-center justify-center gap-2">
            <span>ارسال پیام</span>
          </button>
        </form>

        <div className="mt-12 flex justify-center gap-10 pt-10 border-t border-slate-800/50">
          <SocialIcon
            icon="mail"
            label="ایمیل"
            href="mailto:treeroot.ir@gmail.com"
          />
          <SocialIcon
            icon="linkedin"
            label="لینکدین"
            href="https://linkedin.com/in/ali-azmoodeh"
          />
          <SocialIcon
            icon="github"
            label="گیت‌هاب"
            href="https://github.com/aliazmoodehvaldi"
          />
        </div>
      </div>
    </div>
  );
};

const SocialIcon: React.FC<{ icon: string; label: string; href: string }> = ({
  icon,
  label,
  href,
}) => {
  const isBrand = icon in BrandIcons;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-slate-400 hover:text-white transition-colors flex flex-col items-center gap-2 group"
      aria-label={label}>
      <span className="bg-surface-dark p-4 rounded-2xl border border-slate-700 group-hover:border-primary group-hover:text-primary transition-all duration-300 group-hover:-translate-y-1 shadow-lg flex items-center justify-center h-14 w-14">
        {isBrand ? (
          BrandIcons[icon]
        ) : (
          <span className="material-symbols-outlined text-2xl">{icon}</span>
        )}
      </span>
      <span className="text-xs font-sans font-medium tracking-wider">
        {label}
      </span>
    </a>
  );
};

export default ContactForm;
