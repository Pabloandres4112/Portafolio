// components/Projects.tsx

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';
import { ExternalLink, ImageOff } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { translations } from '../../translations/translations';

interface FeaturedProject {
  id: number;
  title: string;
  description: string;
  tech: string[];
  demo?: string;
  github?: string;
  screenshotPending?: boolean;
}

interface CompactProject {
  id: number;
  title: string;
  description: string;
  tech: string[];
  github: string;
}

const featuredProjects: FeaturedProject[] = [
  {
    id: 1,
    title: 'Vitrina Digital',
    description: 'Catálogo digital para que pequeños negocios reciban pedidos organizados por WhatsApp: catálogo público por tienda, carrito, planes y panel de administración.',
    tech: ['Next.js', 'TypeScript', 'Supabase', 'Vercel'],
    demo: 'https://vitrina-digital-prod.vercel.app/',
    screenshotPending: true,
  },
  {
    id: 2,
    title: 'CajaSimple',
    description: 'Caja registradora e inventario para Windows que funciona sin internet: ventas, inventario, lector de códigos, cierre de caja, importación desde Excel y copias de seguridad. Valida sus licencias contra Vitrina Digital.',
    tech: ['React 19', 'TypeScript', 'Tauri 2 (Rust)', 'SQLite'],
    demo: 'https://vitrina-digital-prod.vercel.app/cajasimple',
    screenshotPending: true,
  },
];

const compactProjects: CompactProject[] = [
  {
    id: 3,
    title: 'TurnoYa',
    description: 'Gestión de colas y turnos para pequeños negocios. App móvil, API REST e integración con WhatsApp.',
    tech: ['React Native', 'NestJS', 'TypeScript', 'Docker'],
    github: 'https://github.com/Pabloandres4112/turnoya-queue-system',
  },
  {
    id: 4,
    title: 'Audivox',
    description: 'Aplicación de música básica con interfaz moderna y controles de reproducción intuitivos.',
    tech: ['React', 'TypeScript', 'Audio API'],
    github: 'https://github.com/Pabloandres4112/Audivox',
  },
];

const Projects: React.FC = () => {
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
    <section className="py-24 md:py-24 px-4 bg-[var(--color-bg)]">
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
          {t.projects.title}
        </motion.h2>

        {/* Proyectos principales */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {featuredProjects.map((project) => (
            <motion.div
              key={project.id}
              className="bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] overflow-hidden"
              variants={fadeInUp}
            >
              {project.screenshotPending ? (
                <div className="h-48 flex flex-col items-center justify-center gap-2 border-b border-dashed border-[var(--color-field-border)] text-[var(--color-ink-muted)] text-sm">
                  <ImageOff size={24} />
                  Captura pendiente
                </div>
              ) : null}

              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-[var(--color-ink)]">
                  {project.title}
                </h3>
                <p className="text-sm leading-relaxed mb-4 text-[var(--color-ink-muted)]">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs rounded-md border border-[var(--color-border)] text-[var(--color-ink-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-5">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-semibold text-[var(--color-ink)] hover:text-[var(--color-accent)] transition-colors duration-150"
                    >
                      <FaGithub /> {t.projects.code}
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-semibold text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] transition-colors duration-150"
                    >
                      <ExternalLink size={16} /> {t.projects.demo}
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Otros proyectos */}
        <div className="grid sm:grid-cols-2 gap-4">
          {compactProjects.map((project) => (
            <motion.div
              key={project.id}
              className="bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] p-5"
              variants={fadeInUp}
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <h3 className="text-base font-bold text-[var(--color-ink)]">
                  {project.title}
                </h3>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t.projects.code} ${project.title}`}
                  className="text-[var(--color-ink-muted)] hover:text-[var(--color-accent)] transition-colors duration-150 shrink-0"
                >
                  <FaGithub size={18} />
                </a>
              </div>
              <p className="text-sm leading-relaxed mb-3 text-[var(--color-ink-muted)]">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 text-xs rounded-md border border-[var(--color-border)] text-[var(--color-ink-muted)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
