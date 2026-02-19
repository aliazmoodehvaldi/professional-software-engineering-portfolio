import React, { useState, useRef } from 'react';
import { PROJECTS } from '../constants';

const ProjectsGrid: React.FC = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6 border-b border-slate-800 pb-8">
        <div dir="rtl" className="w-full px-4 sm:px-6 lg:px-8 text-right">
          <h2
            id="projects-heading"
            className="text-3xl font-bold text-white sm:text-4xl">
            پروژه‌های منتخب
          </h2>
          <p className="mt-4 text-slate-400 text-lg">
            آثاری که ترکیبی از خلاقیت و مهندسی دقیق هستند
          </p>
        </div>
        <a
          href="https://github.com/aliazmoodehvaldi?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="مشاهده تمام پروژه‌های من در پروفایل گیت‌هاب"
          className="group text-primary hover:text-white transition-colors flex items-center gap-2 text-sm font-bold bg-primary/5 px-4 py-2 rounded-lg border border-primary/20 hover:bg-primary/20 focus:outline-none focus:ring-2 focus:ring-primary/50 whitespace-nowrap">
          مشاهده همه در گیت‌هاب
          <span
            className="material-symbols-outlined text-lg transition-transform group-hover:-translate-x-1"
            aria-hidden="true">
            arrow_back
          </span>
        </a>
      </div>

      <div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start"
        role="list"
        aria-labelledby="projects-heading">
        {PROJECTS.map((project, index) => {
          const isExpanded = expandedIndex === index;
          const detailsId = `project-details-${index}`;

          return (
            <article
              key={index}
              ref={el => (cardRefs.current[index] = el)}
              role="listitem"
              className={`group rounded-2xl bg-surface-light border border-slate-800 overflow-hidden relative transition-all duration-500 ease-out cursor-default hover:shadow-[0_20px_50px_-12px_rgba(13,185,242,0.3)] hover:border-primary/40 ${
                isExpanded
                  ? 'ring-2 ring-primary/50 scale-[1.02] z-30 shadow-[0_20px_50px_-12px_rgba(13,185,242,0.4)]'
                  : 'hover:-translate-y-3 hover:scale-[1.02]'
              }`}>
              {/* Card Body */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>

                  <button
                    onClick={() => toggleExpand(index)}
                    aria-expanded={isExpanded}
                    aria-controls={detailsId}
                    aria-label={
                      isExpanded
                        ? `بستن جزئیات پروژه ${project.title}`
                        : `مشاهده جزئیات بیشتر پروژه ${project.title}`
                    }
                    className={`flex items-center justify-center w-8 h-8 rounded-full hover:bg-white/10 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/50 ${
                      isExpanded
                        ? 'bg-primary/20 text-primary'
                        : 'text-slate-500'
                    }`}>
                    <span
                      className={`material-symbols-outlined transition-transform duration-300 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}>
                      keyboard_arrow_down
                    </span>
                  </button>
                </div>

                <p className="text-slate-400 text-sm mb-4 font-display">
                  {project.englishTitle} | {project.year}
                </p>

                <div className="mt-4 mb-6">
                  <a
                    href={project.githubUrl || 'https://github.com'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-2.5 px-4 bg-white/5 hover:bg-primary/10 border border-white/10 hover:border-primary/50 text-white hover:text-primary rounded-xl text-sm font-bold transition-all duration-300 group/btn shadow-sm hover:shadow-[0_0_20px_rgba(13,185,242,0.2)] focus:outline-none focus:ring-2 focus:ring-primary/50">
                    مشاهده در گیت‌هاب
                  </a>
                </div>

                <div
                  id={detailsId}
                  aria-hidden={!isExpanded}
                  className={`grid transition-all duration-500 ease-in-out ${
                    isExpanded
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}>
                  <div className="overflow-hidden">
                    <div className="pb-4 space-y-4">
                      <p className="text-slate-300 text-sm leading-relaxed border-r-2 border-primary/30 pr-4">
                        {project.detailedDescription}
                      </p>
                    </div>
                  </div>
                </div>

                {!isExpanded && (
                  <p className="text-slate-400 text-sm line-clamp-2 mb-4">
                    {project.description}
                  </p>
                )}

                <div className="flex flex-wrap gap-2 mt-2">
                  {project.tags.map(tag => (
                    <span
                      key={tag}
                      className="text-[10px] font-medium text-slate-400 bg-white/5 px-2.5 py-1 rounded-md border border-white/5 group-hover:border-primary/20 transition-colors">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <style>{`
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};

export default ProjectsGrid;
