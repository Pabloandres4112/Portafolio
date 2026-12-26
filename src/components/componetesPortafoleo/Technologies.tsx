// components/Technologies.tsx
import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useTheme } from '../../contexts/ThemeContext';
import { translations } from '../../translations/translations';

const Technologies: React.FC = () => {
  const { language } = useTheme();
  const t = translations[language];
  const shouldReduceMotion = useReducedMotion();

  const rows = [
    { label: t.technologies.frontend, list: t.technologies.frontendList },
    { label: t.technologies.mobile, list: t.technologies.mobileList },
    { label: t.technologies.backend, list: t.technologies.backendList },
    { label: t.technologies.tools, list: t.technologies.toolsList },
  ];

  return (
    <section className="py-12 px-4 bg-[var(--color-bg)]">
      <motion.div
        className="max-w-[1100px] mx-auto"
        initial={shouldReduceMotion ? {} : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.2 }}
      >
        <h2 className="text-2xl md:text-3xl font-bold text-[var(--color-ink)] mb-8">
          {t.technologies.title}
        </h2>

        <div className="divide-y divide-[var(--color-border)] border-t border-b border-[var(--color-border)]">
          {rows.map((row) => (
            <div
              key={row.label}
              className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6 py-4"
            >
              <span className="sm:w-48 shrink-0 font-semibold text-[var(--color-ink)]">
                {row.label}
              </span>
              <span className="text-[var(--color-ink-muted)]">{row.list}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Technologies;
