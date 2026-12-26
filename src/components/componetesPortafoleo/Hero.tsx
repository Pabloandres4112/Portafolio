// components/Hero.tsx
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useTheme } from '../../contexts/ThemeContext';
import { translations } from '../../translations/translations';

interface HeroProps {
  onNavigate: (sectionId: "about" | "projects" | "contact") => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const { language } = useTheme();
  const t = translations[language];
  const shouldReduceMotion = useReducedMotion();

  const fadeInUp = {
    initial: shouldReduceMotion ? {} : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.2 },
  };

  return (
    <section className="pt-28 pb-12 px-4 bg-[var(--color-bg)]">
      <div className="max-w-[1100px] mx-auto grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial="initial"
          animate="animate"
          variants={fadeInUp}
        >
          <h1 className="text-3xl md:text-[44px] font-bold text-[var(--color-ink)] leading-tight mb-5">
            {t.hero.headline}
          </h1>

          <p className="text-base md:text-lg text-[var(--color-ink-muted)] leading-relaxed mb-8">
            {t.hero.intro}
          </p>

          <div className="flex flex-wrap gap-4">
            <button
              className="px-6 py-3 bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] rounded-lg font-semibold text-base text-[var(--color-on-accent)] transition-colors duration-150"
              onClick={() => onNavigate("projects")}
            >
              {t.hero.viewProjects}
            </button>

            <button
              className="px-6 py-3 border border-[var(--color-border)] text-[var(--color-ink)] rounded-lg font-semibold text-base hover:border-[var(--color-accent)] transition-colors duration-150"
              onClick={() => onNavigate("contact")}
            >
              {t.hero.contact}
            </button>
          </div>
        </motion.div>

        <motion.div
          className="relative mt-4 md:mt-0"
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, delay: shouldReduceMotion ? 0 : 0.08 }}
        >
          <div className="rounded-xl border border-[var(--color-border)] overflow-hidden bg-[var(--color-surface)]">
            <img
              src="/projects/vitrina-digital.webp"
              alt="Vitrina Digital"
              className="w-full h-auto block"
              width={1440}
              height={900}
            />
          </div>

          <div className="hidden sm:block absolute -bottom-6 -left-6 w-[45%] rounded-xl border border-[var(--color-border)] overflow-hidden bg-[var(--color-surface)] shadow-[0_8px_24px_rgba(0,0,0,0.12)]">
            <img
              src="/projects/cajasimple.webp"
              alt="CajaSimple"
              className="w-full h-auto block"
              width={1600}
              height={1000}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
