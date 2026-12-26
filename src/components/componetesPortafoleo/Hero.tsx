// components/Hero.tsx
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Rocket, Mail, ChevronDown } from "lucide-react";
import { useTheme } from '../../contexts/ThemeContext';
import { translations } from '../../translations/translations';

interface HeroProps {
  onNavigate: (sectionId: "about" | "projects") => void;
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

  const staggerContainer = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.06,
      },
    },
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-4 pt-24 pb-16 bg-[var(--color-bg)]">
      <motion.div
        className="text-center max-w-[1100px] mx-auto"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        <motion.h1
          className="text-[36px] md:text-[56px] font-bold mb-4 text-[var(--color-ink)] leading-tight"
          variants={fadeInUp}
        >
          {t.hero.title}
        </motion.h1>

        <motion.h2
          className="text-xl md:text-2xl font-semibold text-[var(--color-ink)] mb-6"
          variants={fadeInUp}
        >
          {t.hero.subtitle}
        </motion.h2>

        <motion.p
          className="text-base md:text-lg text-[var(--color-ink-muted)] mb-10 max-w-2xl mx-auto leading-relaxed"
          variants={fadeInUp}
        >
          {t.hero.description}
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          variants={fadeInUp}
        >
          <motion.button
            className="px-6 py-3 bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] rounded-lg font-semibold text-base text-[var(--color-on-accent)] flex items-center gap-2 transition-colors duration-150"
            onClick={() => onNavigate("projects")}
          >
            <Rocket size={18} /> {t.hero.viewProjects}
          </motion.button>

          <motion.a
            href="mailto:perdomo4112@gmail.com?subject=Interesado%20en%20tu%20perfil"
            className="px-6 py-3 border border-[var(--color-border)] text-[var(--color-ink)] rounded-lg font-semibold text-base flex items-center gap-2 hover:border-[var(--color-accent)] transition-colors duration-150"
          >
            <Mail size={18} /> {t.hero.contact}
          </motion.a>
        </motion.div>

        <motion.div className="mt-16 flex justify-center" variants={fadeInUp}>
          <motion.div
            animate={shouldReduceMotion ? {} : { y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="cursor-pointer text-[var(--color-ink-muted)]"
            onClick={() => onNavigate("about")}
          >
            <ChevronDown size={24} />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
