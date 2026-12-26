// components/Navbar.tsx

import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { translations } from '../../translations/translations';

export type SectionId = 'home' | 'about' | 'skills' | 'projects' | 'contact';

interface NavItem {
  id: SectionId;
  label: string;
}

interface NavbarProps {
  activeSection: SectionId;
  onNavigate: (sectionId: SectionId) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme, language, toggleTheme, toggleLanguage } = useTheme();
  const t = translations[language];
  const shouldReduceMotion = useReducedMotion();

  const navItems: NavItem[] = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'skills', label: t.nav.skills },
    { id: 'projects', label: t.nav.projects },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleClick = (id: SectionId) => {
    onNavigate(id);
    setIsMenuOpen(false);
  };

  return (
    <motion.nav
      className="fixed top-0 w-full z-50 bg-[var(--color-surface)] border-b border-[var(--color-border)]"
      initial={shouldReduceMotion ? false : { y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center h-14">
          <button
            className="text-base font-bold text-[var(--color-ink)] cursor-pointer"
            onClick={() => handleClick('home')}
          >
            {t.nav.portfolio}
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleClick(item.id)}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors duration-150 ${
                  activeSection === item.id
                    ? 'text-[var(--color-accent)]'
                    : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
                }`}
              >
                {item.label}
              </button>
            ))}

            <button
              onClick={toggleLanguage}
              className="ml-2 px-3 py-1.5 rounded-md text-sm font-semibold border border-[var(--color-border)] text-[var(--color-ink)] hover:border-[var(--color-accent)] transition-colors duration-150"
            >
              {language === 'es' ? 'EN' : 'ES'}
            </button>

            <button
              onClick={toggleTheme}
              aria-label="Cambiar tema"
              className="p-2 rounded-md border border-[var(--color-border)] text-[var(--color-ink)] hover:border-[var(--color-accent)] transition-colors duration-150"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-[var(--color-ink)]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Abrir menú"
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="md:hidden bg-[var(--color-surface)] border-t border-[var(--color-border)]"
            initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.15 }}
          >
            <div className="px-4 py-3 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleClick(item.id)}
                  className={`block w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors duration-150 ${
                    activeSection === item.id
                      ? 'text-[var(--color-accent)]'
                      : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  {item.label}
                </button>
              ))}

              <div className="flex gap-2 pt-2">
                <button
                  onClick={toggleLanguage}
                  className="flex-1 px-3 py-2 rounded-md text-sm font-semibold border border-[var(--color-border)] text-[var(--color-ink)]"
                >
                  {language === 'es' ? 'EN' : 'ES'}
                </button>
                <button
                  onClick={toggleTheme}
                  className="flex-1 px-3 py-2 rounded-md text-sm border border-[var(--color-border)] text-[var(--color-ink)] flex items-center justify-center gap-2"
                >
                  {theme === 'dark' ? <><Sun size={16} /> {t.nav.light}</> : <><Moon size={16} /> {t.nav.dark}</>}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
