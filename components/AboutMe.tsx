
import React from 'react';

const AboutMe: React.FC = () => {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Decorative Side / Image Placeholder */}
        <div className="relative order-2 lg:order-1">
          <div className="relative z-10 rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-surface-dark group">
            <div className="aspect-[4/5] relative">
              <img 
                src="/imgs/photo-1.avif" 
                alt="Workspace" 
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent"></div>
              
              <div className="absolute bottom-8 right-8 left-8">
                <div className="p-6 rounded-2xl bg-surface-light/80 backdrop-blur-md border border-white/10 shadow-xl">
                  <p className="text-primary font-display font-bold text-sm mb-2 uppercase tracking-widest">بنظرم</p>
                  <p className="text-white text-lg font-medium leading-relaxed italic">
                    "معماری خوب، مثل هنر است؛ در عین پیچیدگی، باید ساده و بی‌پیرایه به نظر برسد."
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute -top-8 -right-8 w-32 h-32 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 -translate-y-1/2 -right-4 w-1 h-2/3 bg-gradient-to-b from-transparent via-primary/50 to-transparent"></div>
        </div>

        {/* Text Content */}
        <div className="order-1 lg:order-2 space-y-8">
          <div>
            <h2 className="text-primary font-display font-bold tracking-widest uppercase text-sm mb-4">Who I Am</h2>
            <h3 className="text-4xl sm:text-5xl font-black text-white leading-tight">
              خالق راهکارهای دیجیتال <br/>
              <span className="text-slate-400">با چاشنی خلاقیت و مهندسی</span>
            </h3>
          </div>

          <div className="space-y-6 text-slate-300 text-lg leading-relaxed">
            <p>
              من مهندس نرم‌افزار با بیش از ۴ سال تجربه در توسعه محصولات مقیاس‌پذیر هستم و پیش از آن نیز سابقه‌ای در زمینه مقدماتی توسعه نرم‌افزار داشته‌ام. علاقه و اشتیاق من به حل مسائل پیچیده باعث شده مسیر حرفه‌ای خود را در طراحی و توسعه نرم‌افزارهای با کیفیت و قابل اعتماد ادامه دهم و مهارت‌هایم را در خلق تجربه‌های کاربری و سیستم‌های پایدار بهبود بخشم
            </p>
            <p>
              باور دارم که تکنولوژی ابزاری برای بهتر کردن زندگی انسان‌هاست. به همین دلیل در هر خط کدی که می‌نویسم، نه تنها به پرفورمنس و امنیت، بلکه به تجربه نهایی کاربر و پایداری سیستم در بلندمدت فکر می‌کنم.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/30 transition-colors group">
              <span className="material-symbols-outlined text-primary mb-4 text-3xl group-hover:scale-110 transition-transform inline-block">auto_fix_high</span>
              <h4 className="text-white font-bold text-xl mb-2">اشتیاق به نوآوری</h4>
              <p className="text-slate-400 text-sm">همیشه به دنبال یادگیری آخرین ترندهای دنیای تکنولوژی و پیاده‌سازی آن‌ها در دنیای واقعی هستم.</p>
            </div>
            
            <div className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/30 transition-colors group">
              <span className="material-symbols-outlined text-primary mb-4 text-3xl group-hover:scale-110 transition-transform inline-block">verified_user</span>
              <h4 className="text-white font-bold text-xl mb-2">تعهد به کیفیت</h4>
              <p className="text-slate-400 text-sm">کد تمیز، تست‌پذیر و مستند شده برای من یک انتخاب نیست، بلکه یک استاندارد جدایی‌ناپذیر است.</p>
            </div>
          </div>

          <div className="pt-4">
            <div className="flex items-center gap-6">
              <div>
                <p className="text-3xl font-bold text-white font-display">10+</p>
                <p className="text-slate-500 text-xs">پروژه موفق</p>
              </div>
              <div className="w-px h-8 bg-slate-800"></div>
              <div>
                <p className="text-3xl font-bold text-white font-display">4+</p>
                <p className="text-slate-500 text-xs">سال تجربه</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutMe;
