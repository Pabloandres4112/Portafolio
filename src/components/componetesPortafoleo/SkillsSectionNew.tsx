import React, { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronDown, Eye, EyeOff } from 'lucide-react';
import { useSkillTranslations } from '../../hooks/useSkillTranslations';
import { getSkillIcon } from '../../utils/skillHelpers';

const INITIAL_VISIBLE = 6;

const SkillsSection: React.FC = () => {
  const { skills, t } = useSkillTranslations();
  const [expandedSkills, setExpandedSkills] = useState<Record<string, boolean>>({});
  const [showAll, setShowAll] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const visibleSkills = useMemo(
    () => showAll ? skills : skills.slice(0, INITIAL_VISIBLE),
    [showAll, skills]
  );

  const toggleExpand = useCallback((key: string) => {
    setExpandedSkills(prev => ({ ...prev, [key]: !prev[key] }));
  }, []);

  return (
    <section className="py-24 px-4 bg-[var(--color-bg)]">
      <motion.div
        className="max-w-[1100px] mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.2 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-[var(--color-ink)]">
          {t.skills.title}
        </h2>

        <AnimatePresence mode="wait">
          <motion.div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" layout>
            {visibleSkills.map((skill, idx) => {
              const Icon = getSkillIcon(skill.key);
              const isExpanded = expandedSkills[skill.key];
              const levelLabel = t.skills[skill.experience.toLowerCase() as 'advanced' | 'intermediate' | 'basic' | 'beginner'];

              return (
                <motion.div
                  key={skill.key}
                  className="rounded-xl p-6 border border-[var(--color-border)] bg-[var(--color-surface)] transition-colors duration-150"
                  initial={shouldReduceMotion ? {} : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: shouldReduceMotion ? 0 : idx * 0.04 }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-lg border border-[var(--color-border)] flex items-center justify-center text-[var(--color-accent)]">
                        <Icon size={20} />
                      </div>
                      <div>
                        <h3 className="font-bold text-base text-[var(--color-ink)]">{skill.name}</h3>
                        <p className="text-xs text-[var(--color-ink-muted)]">{skill.category}</p>
                      </div>
                    </div>
                    <span className="text-xs font-medium px-2 py-1 rounded-md border border-[var(--color-border)] text-[var(--color-ink-muted)]">
                      {levelLabel}
                    </span>
                  </div>

                  <p className="text-sm text-[var(--color-ink-muted)] mb-3 leading-relaxed">
                    {skill.short}
                  </p>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.p
                        initial={shouldReduceMotion ? {} : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        className="text-xs text-[var(--color-ink-muted)] mb-3 leading-relaxed overflow-hidden"
                      >
                        {skill.long}
                      </motion.p>
                    )}
                  </AnimatePresence>

                  <button
                    onClick={() => toggleExpand(skill.key)}
                    className="flex items-center gap-2 text-xs font-medium text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] transition-colors duration-150"
                  >
                    {isExpanded ? <><EyeOff size={14} /> Ver menos</> : <><Eye size={14} /> Ver más</>}
                  </button>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {skills.length > INITIAL_VISIBLE && (
          <div className="flex justify-center mt-12">
            <button
              onClick={() => setShowAll(!showAll)}
              className="flex items-center gap-2 px-6 py-3 border border-[var(--color-border)] text-[var(--color-ink)] font-semibold rounded-lg hover:border-[var(--color-accent)] transition-colors duration-150"
            >
              <span>{showAll ? t.skills.showLess : `${t.skills.showAll} (${skills.length})`}</span>
              <motion.span
                animate={{ rotate: showAll ? 180 : 0 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
              >
                <ChevronDown size={16} />
              </motion.span>
            </button>
          </div>
        )}
      </motion.div>
    </section>
  );
};

export default SkillsSection;
