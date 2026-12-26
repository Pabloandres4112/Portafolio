// components/Footer.tsx

import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../contexts/ThemeContext';
import { translations } from '../../translations/translations';

const Footer: React.FC = () => {
  const { language } = useTheme();
  const t = translations[language];

  return (
    <motion.footer
      className="border-t border-[var(--color-border)] py-8 px-4 bg-[var(--color-bg)]"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.2 }}
    >
      <div className="max-w-[1100px] mx-auto text-center">
        <p className="text-[var(--color-ink-muted)]">
          © {new Date().getFullYear()} Pablo Andrés Perdomo. {t.footer.rights}
        </p>
      </div>
    </motion.footer>
  );
};

export default Footer;
