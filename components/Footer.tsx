
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-10 border-t border-slate-800 bg-background-dark text-center relative z-10">
      <p className="text-slate-500 text-sm flex items-center justify-center gap-1">
        طراحی و توسعه با <span className="text-red-500 material-symbols-outlined text-sm">favorite</span> توسط <span className="text-primary font-bold">Google Stitch</span> © {new Date().getFullYear()}
      </p>
    </footer>
  );
};

export default Footer;
