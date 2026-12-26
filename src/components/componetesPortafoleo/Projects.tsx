// components/Projects.tsx

import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { useTheme } from '../../contexts/ThemeContext';
import { translations } from '../../translations/translations';

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: { transition: { staggerChildren: 0.15 } }
};

const projects = [
  {
    id: 1,
    title: 'PollosApp',
    description: 'Aplicación web y móvil colaborativa para gestión y registro de negocios. Plataforma completa con React frontend, backend escalable, y soporte multiplataforma (iOS/Android).',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&h=500&fit=crop',
    tech: ['React', 'JavaScript', 'Kotlin', 'Swift', 'Backend'],
    github: 'https://github.com/alejandroDpAL/pollosapp',
    demo: '#'
  },
  {
    id: 2,
    title: 'Audivox',
    description: 'Aplicación de música básica desarrollada con React y TypeScript. Interfaz moderna y responsiva para reproducción de audio con controles intuitivos.',
    image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=900&h=500&fit=crop',
    tech: ['React', 'TypeScript', 'Audio API'],
    github: 'https://github.com/Pabloandres4112/Audivox',
    demo: '#'
  },
  {
    id: 3,
    title: 'TurnoYa - Sistema de Gestión de Turnos',
    description: 'Solución completa para gestionar colas y turnos en pequeños negocios. App móvil React Native, API REST con NestJS, integración WhatsApp y dashboard en tiempo real.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&h=500&fit=crop',
    tech: ['React Native', 'NestJS', 'TypeScript', 'WhatsApp API', 'Docker'],
    github: 'https://github.com/Pabloandres4112/turnoya-queue-system',
    demo: '#'
  },
  {
    id: 4,
    title: 'Create React Pro',
    description: 'CLI multiplataforma profesional para generar proyectos React con TypeScript, Tailwind CSS y las mejores prácticas de desarrollo moderno.',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=900&h=500&fit=crop',
    tech: ['Node.js', 'TypeScript', 'CLI'],
    github: 'https://github.com/Pabloandres4112/create-react-pro',
    demo: '#'
  }
];

const Projects: React.FC = () => {
  const { language } = useTheme();
  const t = translations[language];

  return (
    <section className="min-h-screen py-20 px-6 bg-white dark:bg-gradient-to-br dark:from-purple-950 dark:via-slate-900 dark:to-purple-950">
      <motion.div
        className="max-w-7xl mx-auto"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={staggerContainer}
      >
        {/* Título principal */}
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent"
          variants={fadeInUp}
        >
          {t.projects.title}
        </motion.h2>

        {/* Contenedor flexible: tarjetas grandes */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              className="relative bg-white dark:bg-gradient-to-b dark:from-purple-900/40 dark:to-slate-800/40 rounded-3xl overflow-hidden shadow-lg border-2 border-gray-200 dark:border-purple-500/30 hover:border-blue-500 dark:hover:border-purple-400 transition-all duration-300 group"
              variants={fadeInUp}
              whileHover={{ scale: 1.02, y: -6 }}
            >
              {/* Imagen */}
              <div className="relative h-56 overflow-hidden">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              </div>

              {/* Contenido principal */}
              <div className="p-8 flex flex-col justify-between h-[calc(100%-14rem)]">
                <div>
                  <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-purple-100 group-hover:text-blue-600 dark:group-hover:text-purple-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-800 dark:text-gray-200 text-base leading-relaxed mb-5">
                    {project.description}
                  </p>
                </div>

                {/* Tecnologías */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-blue-100 text-blue-700 dark:bg-purple-600/40 dark:text-purple-200 text-sm rounded-full font-medium border border-blue-200 dark:border-purple-500/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Botones */}
                <div className="flex gap-5">
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-blue-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 font-semibold transition-colors"
                    whileHover={{ scale: 1.08 }}
                  >
                    <FaGithub /> {t.projects.code}
                  </motion.a>
                  {project.demo && project.demo !== '#' && (
                    <motion.a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-purple-600 dark:text-gray-300 hover:text-pink-600 dark:hover:text-pink-400 font-semibold transition-colors"
                      whileHover={{ scale: 1.08 }}
                    >
                      <FaExternalLinkAlt /> {t.projects.demo}
                    </motion.a>
                  )}
                </div>
              </div>

              {/* Efecto luminoso del borde (suave y limpio) */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(130deg, rgba(168,85,247,0.15), rgba(236,72,153,0.15))',
                }}
                animate={{
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
