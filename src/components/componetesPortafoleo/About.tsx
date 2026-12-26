// components/About.tsx
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useTheme } from '../../contexts/ThemeContext';
import { translations } from '../../translations/translations';

const About: React.FC = () => {
  const { language } = useTheme();
  const t = translations[language];
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="py-12 px-4 bg-[var(--color-bg)]">
      <motion.div
        className="max-w-[1100px] mx-auto"
        initial={shouldReduceMotion ? {} : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.2 }}
      >
        <h2 className="text-2xl md:text-3xl font-bold text-[var(--color-ink)] mb-5">
          {t.about.title}
        </h2>
        <p className="text-base md:text-lg text-[var(--color-ink-muted)] leading-relaxed max-w-[720px]">
          {t.about.paragraph}
        </p>
      </motion.div>
    </section>
  );
};

export default About;
