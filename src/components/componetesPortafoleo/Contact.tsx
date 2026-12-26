import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  FaEnvelope,
  FaLinkedin,
  FaWhatsapp,
  FaGithub,
} from 'react-icons/fa';
import { useForm, ValidationError } from '@formspree/react';
import { useTheme } from '../../contexts/ThemeContext';
import { translations } from '../../translations/translations';

const Contact: React.FC = () => {
  const { language } = useTheme();
  const t = translations[language];
  const shouldReduceMotion = useReducedMotion();
  const mensaje = encodeURIComponent("Hola Pablo, Vengo de tu Portafolio");
  const whatsappUrl = `https://wa.me/573027938712?text=${mensaje}`;
  const [state, handleSubmit] = useForm("xrbkqrrn");

  const links = [
    { icon: FaEnvelope, label: 'perdomo4112@gmail.com', href: 'mailto:perdomo4112@gmail.com' },
    { icon: FaWhatsapp, label: t.contact.whatsapp, href: whatsappUrl },
    { icon: FaLinkedin, label: t.contact.linkedin, href: 'https://www.linkedin.com/in/pablo-andr%C3%A9s-perdomo-mancera-37b139395/' },
    { icon: FaGithub, label: t.contact.github, href: 'https://github.com/Pabloandres4112' },
  ];

  return (
    <section id="contact" className="py-12 px-4 bg-[var(--color-bg)]">
      <motion.div
        className="max-w-[1100px] mx-auto"
        initial={shouldReduceMotion ? {} : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.2 }}
      >
        <h2 className="text-2xl md:text-3xl font-bold text-[var(--color-ink)] mb-10">
          {t.contact.title}
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <p className="text-[var(--color-ink-muted)] mb-8 text-lg">
              {t.contact.description}
            </p>

            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 text-[var(--color-ink)] hover:text-[var(--color-accent)] transition-colors duration-150"
                  >
                    <link.icon size={18} />
                    <span className="font-medium">{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            {state.succeeded && (
              <div className="mb-6 p-4 border border-[var(--color-accent)] rounded-lg text-center">
                <p className="text-[var(--color-accent)] font-semibold">
                  {t.contact.successMessage}
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <InputField name="name" placeholder={t.contact.namePlaceholder} type="text" state={state} />
              <InputField name="email" placeholder={t.contact.emailPlaceholder} type="email" state={state} />
              <TextareaField name="message" placeholder={t.contact.messagePlaceholder} rows={6} state={state} />

              <button
                type="submit"
                disabled={state.submitting}
                className="w-full py-3 bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] rounded-lg font-semibold text-base text-[var(--color-on-accent)] transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {state.submitting ? t.contact.sending : t.contact.send}
              </button>
            </form>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;

interface FieldProps {
  name: string;
  placeholder: string;
  type?: string;
  rows?: number;
  state: any;
}

const InputField = ({ name, placeholder, type = "text", state }: FieldProps) => (
  <div>
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      required
      className="w-full p-3 bg-[var(--color-surface)] border border-[var(--color-field-border)] rounded-lg focus:outline-none focus:border-[var(--color-accent)] transition-colors duration-150 text-[var(--color-ink)] placeholder-[var(--color-ink-muted)]"
    />
    <ValidationError prefix={name} field={name} errors={state.errors} className="text-red-500 text-sm mt-1" />
  </div>
);

const TextareaField = ({ name, placeholder, rows = 6, state }: FieldProps) => (
  <div>
    <textarea
      name={name}
      placeholder={placeholder}
      rows={rows}
      required
      className="w-full p-3 bg-[var(--color-surface)] border border-[var(--color-field-border)] rounded-lg focus:outline-none focus:border-[var(--color-accent)] transition-colors duration-150 resize-none text-[var(--color-ink)] placeholder-[var(--color-ink-muted)]"
    />
    <ValidationError prefix={name} field={name} errors={state.errors} className="text-red-500 text-sm mt-1" />
  </div>
);
