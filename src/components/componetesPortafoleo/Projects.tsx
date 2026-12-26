// components/Projects.tsx

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';
import { useTheme } from '../../contexts/ThemeContext';
import { translations } from '../../translations/translations';

interface FeaturedProject {
  id: number;
  name: string;
  image: string;
  imageAlt: string;
  problem: { es: string; en: string };
  features: { es: string[]; en: string[] };
  stack: string;
  demo: string;
  linkLabel: { es: string; en: string };
}

interface CompactProject {
  id: number;
  title: string;
  description: { es: string; en: string };
  tech: string[];
  github: string;
}

const featuredProjects: FeaturedProject[] = [
  {
    id: 1,
    name: 'Vitrina Digital',
    image: '/projects/vitrina-digital-closeup.webp',
    imageAlt: 'Catálogo de ejemplo "Donde Marleny" y pedido recibido por WhatsApp en Vitrina Digital',
    problem: {
      es: 'Mostrar precios y tomar pedidos por WhatsApp a mano es lento y se desordena rápido.',
      en: 'Sharing prices and taking orders by hand over WhatsApp is slow and gets messy fast.',
    },
    features: {
      es: ['Catálogo público por tienda', 'Carrito de pedidos', 'Panel de administración'],
      en: ['Public catalog per store', 'Order cart', 'Admin dashboard'],
    },
    stack: 'Next.js · TypeScript · Supabase · Vercel',
    demo: 'https://vitrina-digital-prod.vercel.app/',
    linkLabel: { es: 'Ver Vitrina Digital', en: 'View Vitrina Digital' },
  },
  {
    id: 2,
    name: 'CajaSimple',
    image: '/projects/cajasimple.webp',
    imageAlt: 'Pantalla de venta de CajaSimple',
    problem: {
      es: 'Muchos negocios pequeños no tienen internet estable para su punto de venta.',
      en: "Many small businesses don't have stable internet for their point of sale.",
    },
    features: {
      es: ['Ventas e inventario', 'Cierre de caja', 'Copias de seguridad'],
      en: ['Sales and inventory', 'Cash register closing', 'Backups'],
    },
    stack: 'React 19 · TypeScript · Tauri 2 (Rust) · SQLite',
    demo: 'https://vitrina-digital-prod.vercel.app/cajasimple',
    linkLabel: { es: 'Ver CajaSimple', en: 'View CajaSimple' },
  },
];

const compactProjects: CompactProject[] = [
  {
    id: 3,
    title: 'TurnoYa',
    description: {
      es: 'Gestión de colas y turnos para pequeños negocios. App móvil, API REST e integración con WhatsApp.',
      en: 'Queue and appointment management for small businesses. Mobile app, REST API and WhatsApp integration.',
    },
    tech: ['React Native', 'NestJS', 'TypeScript', 'Docker'],
    github: 'https://github.com/Pabloandres4112/Nexturna',
  },
  {
    id: 4,
    title: 'Audivox',
    description: {
      es: 'Aplicación de música en desarrollo.',
      en: 'Music application in development.',
    },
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
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.2 },
  };

  return (
    <section id="projects" className="py-12 px-4 bg-[var(--color-bg)]">
      <div className="max-w-[1100px] mx-auto">
        <motion.h2
          className="text-2xl md:text-3xl font-bold text-[var(--color-ink)] mb-12"
          {...fadeInUp}
        >
          {t.projects.title}
        </motion.h2>

        <div className="space-y-16">
          {featuredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              className={`flex flex-col gap-8 md:gap-10 items-center md:items-start ${
                idx % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'
              }`}
              {...fadeInUp}
            >
              <div className="w-full md:w-[60%]">
                <a href={project.demo} target="_blank" rel="noopener noreferrer">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className="w-full h-auto rounded-xl border border-[var(--color-border)]"
                    loading="lazy"
                  />
                </a>
              </div>

              <div className="w-full md:w-[40%]">
                <h3 className="text-xl font-bold text-[var(--color-ink)] mb-3">
                  {project.name}
                </h3>

                <p className="text-sm font-semibold text-[var(--color-ink-muted)] mb-1">
                  {t.projects.problem}
                </p>
                <p className="text-[var(--color-ink-muted)] mb-4 leading-relaxed">
                  {project.problem[language]}
                </p>

                <p className="text-sm font-semibold text-[var(--color-ink-muted)] mb-1">
                  {t.projects.features}
                </p>
                <ul className="mb-4 space-y-1">
                  {project.features[language].map((feature) => (
                    <li key={feature} className="text-[var(--color-ink-muted)]">
                      {feature}
                    </li>
                  ))}
                </ul>

                <p className="text-sm text-[var(--color-ink-muted)] mb-5">
                  {project.stack}
                </p>

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] transition-colors duration-150"
                >
                  {project.linkLabel[language]} →
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16">
          <div className="divide-y divide-[var(--color-border)] border-t border-b border-[var(--color-border)]">
            {compactProjects.map((project) => (
              <motion.div
                key={project.id}
                className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-6 py-4"
                {...fadeInUp}
              >
                <div className="sm:w-40 shrink-0 flex items-center gap-2">
                  <h3 className="font-semibold text-[var(--color-ink)]">{project.title}</h3>
                </div>
                <div className="flex-1">
                  <p className="text-[var(--color-ink-muted)] mb-1">
                    {project.description[language]}
                  </p>
                  <p className="text-sm text-[var(--color-ink-muted)]">{project.tech.join(' · ')}</p>
                </div>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm font-semibold text-[var(--color-ink)] hover:text-[var(--color-accent)] transition-colors duration-150 shrink-0"
                >
                  <FaGithub /> {t.projects.code}
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
