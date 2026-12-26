// components/About.tsx
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Code2 } from "lucide-react";
import { useTheme } from '../../contexts/ThemeContext';
import { translations } from '../../translations/translations';

const About: React.FC = () => {
  const { language } = useTheme();
  const t = translations[language];
  const shouldReduceMotion = useReducedMotion();

  const fadeInUp = {
    initial: shouldReduceMotion ? {} : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.2 },
  };

  const staggerContainer = {
    animate: { transition: { staggerChildren: shouldReduceMotion ? 0 : 0.06 } },
  };

  return (
    <section
      id="about"
      className="py-24 px-4 bg-[var(--color-bg)]"
    >
      <motion.div
        className="max-w-[1100px] mx-auto"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={staggerContainer}
      >
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-16 text-[var(--color-ink)]"
          variants={fadeInUp}
        >
          {t.about.title}
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div variants={fadeInUp}>
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8 h-full min-h-[220px] flex items-center justify-center">
              <div className="w-14 h-14 rounded-lg border border-[var(--color-border)] flex items-center justify-center text-[var(--color-accent)]">
                <Code2 size={28} />
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="space-y-6">
            <h3 className="text-2xl font-bold text-[var(--color-ink)]">
              {t.about.subtitle}
            </h3>

            <p className="text-[var(--color-ink-muted)] leading-relaxed" dangerouslySetInnerHTML={{ __html: t.about.description1 }} />

            <p className="text-[var(--color-ink-muted)] leading-relaxed">
              {t.about.description2}
            </p>

            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="bg-[var(--color-surface)] p-4 rounded-lg border border-[var(--color-border)]">
                <h4 className="font-semibold text-[var(--color-ink)]">{t.about.frontend}</h4>
                <p className="text-sm text-[var(--color-ink-muted)]">
                  {t.about.frontendTech}
                </p>
              </div>

              <div className="bg-[var(--color-surface)] p-4 rounded-lg border border-[var(--color-border)]">
                <h4 className="font-semibold text-[var(--color-ink)]">{t.about.backend}</h4>
                <p className="text-sm text-[var(--color-ink-muted)]">
                  {t.about.backendTech}
                </p>
              </div>

              <div className="bg-[var(--color-surface)] p-4 rounded-lg border border-[var(--color-border)]">
                <h4 className="font-semibold text-[var(--color-ink)]">{t.about.database}</h4>
                <p className="text-sm text-[var(--color-ink-muted)]">{t.about.databaseTech}</p>
              </div>

              <div className="bg-[var(--color-surface)] p-4 rounded-lg border border-[var(--color-border)]">
                <h4 className="font-semibold text-[var(--color-ink)]">{t.about.tools}</h4>
                <p className="text-sm text-[var(--color-ink-muted)]">{t.about.toolsTech}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
