import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  FaEnvelope,
  FaLinkedin,
  FaWhatsappSquare,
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

  const fadeInUp = {
    initial: shouldReduceMotion ? {} : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.2 },
  };

  const staggerContainer = {
    animate: { transition: { staggerChildren: shouldReduceMotion ? 0 : 0.06 } },
  };

  return (
    <section className="py-24 px-4 bg-[var(--color-bg)]">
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
          {t.contact.title}
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div variants={fadeInUp}>
            <h3 className="text-xl font-bold mb-4 text-[var(--color-ink)]">{t.contact.subtitle}</h3>
            <p className="text-[var(--color-ink-muted)] mb-8">
              {t.contact.description}
            </p>

            <div className="space-y-4">
              <ContactCard
                href="mailto:perdomo4112@gmail.com"
                icon={<FaEnvelope size={18} />}
                title={t.contact.email}
                subtitle="perdomo4112@gmail.com"
              />

              <ContactCard
                href="https://www.linkedin.com/in/pablo-andr%C3%A9s-perdomo-mancera-37b139395/"
                icon={<FaLinkedin size={18} />}
                title={t.contact.linkedin}
                subtitle="Pablo Andrés Perdomo"
              />

              <ContactCard
                href={whatsappUrl}
                icon={<FaWhatsappSquare size={18} />}
                title={t.contact.whatsapp}
                subtitle="3027938712"
              />
            </div>

            <div className="flex gap-3 mt-8">
              {[
                { icon: FaGithub, href: 'https://github.com/Pabloandres4112' },
                { icon: FaLinkedin, href: 'https://www.linkedin.com/in/pablo-andr%C3%A9s-perdomo-mancera-37b139395/' },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-lg flex items-center justify-center border border-[var(--color-border)] text-[var(--color-ink)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors duration-150"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div variants={fadeInUp}>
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
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;


interface ContactCardProps {
  href: string;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}

const ContactCard = ({ href, icon, title, subtitle }: ContactCardProps) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center gap-4 p-4 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-accent)] transition-colors duration-150"
  >
    <div className="w-11 h-11 rounded-lg border border-[var(--color-border)] flex items-center justify-center text-[var(--color-accent)]">
      {icon}
    </div>
    <div>
      <h4 className="font-semibold text-[var(--color-ink)]">{title}</h4>
      <p className="text-[var(--color-ink-muted)] text-sm">{subtitle}</p>
    </div>
  </a>
);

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
