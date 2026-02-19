
import React from 'react';
import { SKILLS } from '../constants';

const SkillsGrid: React.FC = () => {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="mb-20 text-center">
        <h2 className="text-3xl font-bold text-white sm:text-5xl mb-6">تخصص‌ها و ابزارها</h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">مجموعه‌ای از تکنولوژی‌های مدرن که برای خلق ارزش استفاده می‌کنم</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6" role="list">
        {SKILLS.map((skill, index) => {
          const skillId = `skill-title-${index}`;
          const descriptionId = `skill-desc-${index}`;

          return (
            <div 
              key={index} 
              role="listitem"
              aria-labelledby={skillId}
              aria-describedby={descriptionId}
              className={`${skill.span || 'md:col-span-1'} rounded-3xl bg-surface-light/50 border border-white/5 p-8 hover:border-primary/40 transition-all duration-300 group relative backdrop-blur-sm flex flex-col`}
            >
              {/* Background glow contained within the card's shape */}
              <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
                {index === 0 && (
                  <div className="absolute -right-10 -top-10 w-64 h-64 bg-primary/10 rounded-full blur-[80px] group-hover:bg-primary/20 transition-all"></div>
                )}
              </div>
              
              {/* Tooltip - accessible via aria-describedby */}
              <div 
                id={descriptionId}
                className="absolute -top-4 left-1/2 -translate-x-1/2 -translate-y-full w-64 p-4 bg-surface-dark border border-primary/30 rounded-xl shadow-2xl opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 pointer-events-none z-50 text-right"
              >
                <p className="text-xs text-slate-300 leading-relaxed font-sans">
                  {skill.description}
                </p>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-full w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[8px] border-t-primary/30"></div>
              </div>
              
              <div className="flex flex-col h-full relative z-10">
                <div className="flex items-start justify-between mb-6">
                  <div 
                    className="w-12 h-12 bg-surface-dark border border-white/10 rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(13,185,242,0.2)] text-primary group-hover:scale-110 transition-transform"
                    aria-hidden="true"
                  >
                    <span className="material-symbols-outlined text-2xl">{skill.icon}</span>
                  </div>
                </div>

                <h3 
                  id={skillId}
                  className={`font-bold text-white mb-3 ${skill.span?.includes('col-span-2') ? 'text-2xl' : 'text-xl'}`}
                >
                  {skill.title}
                </h3>
                
                <p className="text-slate-400 text-sm mb-6 leading-relaxed line-clamp-2">
                  {skill.description}
                </p>

                {skill.progress && (
                  <div className="mt-auto mb-6 space-y-2">
                    <div 
                      className="w-full h-1.5 bg-surface-dark rounded-full overflow-hidden"
                      role="progressbar"
                      aria-valuenow={skill.progress}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`${skill.title} proficiency`}
                    >
                      <div 
                        className="h-full bg-primary transition-all duration-1000" 
                        style={{ width: `${skill.progress}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-xs text-slate-500" aria-hidden="true">
                      <span>Scalability</span>
                      <span>{skill.progress}%</span>
                    </div>
                  </div>
                )}

                {skill.tags && (
                  <div className="flex flex-wrap gap-2 mt-auto" aria-label={`Tags for ${skill.title}`}>
                    {skill.tags.map(tag => (
                      <span 
                        key={tag} 
                        className="px-3 py-1 rounded-full bg-white/5 text-[10px] text-slate-300 border border-white/5 hover:border-primary/50 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SkillsGrid;
