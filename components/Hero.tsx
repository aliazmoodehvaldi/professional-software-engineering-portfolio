import React from 'react';

const SocialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com/aliazmoodehvaldi',
    icon: (
      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/ali-azmoodeh',
    icon: (
      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
      </svg>
    ),
  },
  {
    name: 'Telegram',
    url: 'https://t.me/treegex',
    icon: (
      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
      </svg>
    ),
  },
];

const Hero: React.FC = () => {
  return (
    <div className="relative flex min-h-screen items-center justify-center pt-28 pb-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none opacity-50"></div>

      {/* Animated Blobs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center">
        <div className="mb-8 inline-flex items-center rounded-full border border-green-500/30 bg-green-500/10 px-4 py-1.5 text-sm text-green-400 backdrop-blur-md shadow-[0_0_15px_rgba(74,222,128,0.2)]">
          <span className="relative flex h-2 w-2 ml-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="font-medium tracking-wide">
            آماده برای پروژه‌های جدید
          </span>
        </div>

        <h1 className="mb-8 text-5xl font-black tracking-tight text-white sm:text-7xl lg:text-8xl leading-[1.15]">
          مهندس{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-cyan-400 to-indigo-400 drop-shadow-[0_0_10px_rgba(13,185,242,0.3)]">
            نرم‌افزار
          </span>{' '}
          <br />و علاقمند به حوزه دواپس
        </h1>

        <p className="mx-auto mb-6 max-w-2xl text-lg text-slate-400 sm:text-xl leading-relaxed font-light">
          تخصص در طراحی و پیاده‌سازی زیرساخت‌های مقیاس‌پذیر و راهکارهای نوین
          دیجیتال. تبدیل چالش‌های پیچیده فنی به کدهای تمیز، امن و بهینه.
        </p>

        {/* Social Links Row */}
        <div className="flex items-center justify-center gap-4 mb-12">
          {SocialLinks.map(link => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.name}
              className="w-11 h-11 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-slate-400 transition-all duration-300 hover:border-primary hover:text-primary hover:-translate-y-1 hover:bg-primary/5 hover:shadow-[0_0_15px_rgba(13,185,242,0.3)]">
              {link.icon}
            </a>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a
            href="#projects"
            className="group relative inline-flex items-center justify-center overflow-hidden rounded-xl bg-primary px-10 py-4 font-bold text-background-dark transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(13,185,242,0.4)]">
            <span className="relative z-10 flex items-center gap-2">
              مشاهده پروژه‌ها
              <span className="material-symbols-outlined text-xl transition-transform group-hover:-translate-x-1">
                arrow_back
              </span>
            </span>
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-white/0 via-white/20 to-white/0 transition-transform duration-500 group-hover:translate-x-full"></div>
          </a>

          <a
            href="/resume.pdf"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-10 py-4 font-bold text-white transition-all hover:bg-white/10 hover:border-white/20 active:scale-95">
            <span className="material-symbols-outlined text-xl">download</span>
            دریافت رزومه
          </a>
        </div>
      </div>

      {/* Bottom Scroll Indicator - Moved additional 10px to the left (Total ml-[-20px]) */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 ml-[-20px] animate-bounce opacity-60 flex flex-col items-center gap-1">
        <span className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-display">
          Scroll
        </span>
        <span className="material-symbols-outlined text-3xl text-primary/70">
          expand_more
        </span>
      </div>
    </div>
  );
};

export default Hero;
