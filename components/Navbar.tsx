
import React from 'react';

interface NavbarProps {
  activeSection: string;
}

const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const navItems = [
    { label: 'خانه', id: 'home' },
    { label: 'درباره من', id: 'about' },
    { label: 'مهارت‌ها', id: 'skills' },
    { label: 'پروژه‌ها', id: 'projects' },
    { label: 'تجربه', id: 'experience' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-nav transition-all duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-blue-600 text-white font-bold font-display text-xl shadow-lg shadow-primary/20">
              A.Z
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`text-sm font-medium transition-colors relative group ${
                  activeSection === item.id ? 'text-primary' : 'text-slate-300 hover:text-primary'
                }`}
              >
                {item.label}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all ${
                  activeSection === item.id ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </a>
            ))}
          </nav>

          <div>
            <a 
              href="#contact" 
              className="flex items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 px-5 py-2.5 text-sm font-bold text-white transition-all duration-300 border border-white/10 hover:border-primary/50"
            >
              تماس با من
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
