import React, { useEffect, useRef, useState } from 'react';
import { EXPERIENCES } from '../constants';
import { Experience } from '../types';

const TimelineItem: React.FC<{ exp: Experience; index: number }> = ({
  exp,
  index,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' },
    );

    if (domRef.current) {
      observer.observe(domRef.current);
    }

    return () => {
      if (domRef.current) observer.unobserve(domRef.current);
    };
  }, []);

  return (
    <div
      ref={domRef}
      className={`relative pr-10 transition-all duration-1000 ease-out transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}>
      <div
        className={`absolute -right-[9px] top-1.5 h-4 w-4 rounded-full transition-transform duration-500 delay-700 ${
          isVisible ? 'scale-100' : 'scale-0'
        } ${
          exp.isCurrent
            ? 'bg-primary ring-4 ring-primary/20 shadow-[0_0_15px_rgba(13,185,242,0.6)]'
            : 'bg-surface-light border-2 border-slate-600'
        } z-10`}></div>

      <div className="flex flex-col md:flex-row md:items-baseline gap-2 mb-3">
        <h3
          className={`text-2xl font-bold ${exp.isCurrent ? 'text-white' : 'text-slate-200'}`}>
          {exp.title}
        </h3>

        <div className="flex-shrink-0">
          <span
            className={`inline-block font-display font-medium text-sm px-3 py-1 rounded-full ${
              exp.isCurrent
                ? 'text-primary bg-primary/10 border border-primary/20'
                : 'text-slate-500'
            }`}>
            {exp.period}
          </span>
        </div>
      </div>

      <div
        className={`${exp.isCurrent ? 'text-slate-300' : 'text-slate-400'} font-medium text-lg mb-4`}>
        {exp.company}
      </div>

      <ul className="relative pl-6 space-y-2">
        {exp.description.map((item, i) => (
          <li
            key={i}
            className="relative text-base font-medium leading-relaxed text-slate-400">
            {/* بولت */}
            <span className="absolute -right-6 top-1 h-2 w-2 rounded-full bg-primary"></span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};

const ExperienceTimeline: React.FC = () => {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl font-bold text-white sm:text-4xl text-center mb-20">
        مسیر حرفه‌ای
      </h2>

      <div className="relative border-r-2 border-slate-800 mr-4 md:mr-0 md:mx-auto space-y-16">
        {EXPERIENCES.map((exp, index) => (
          <TimelineItem key={index} exp={exp} index={index} />
        ))}
      </div>
    </div>
  );
};

export default ExperienceTimeline;
