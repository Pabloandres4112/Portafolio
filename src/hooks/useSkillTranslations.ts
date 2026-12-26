import { useTheme } from '../contexts/ThemeContext';
import { translations } from '../translations/translations';

export type ExperienceLevel = 'Avanzado' | 'Intermedio' | 'Básico' | 'Principiante';
export type SkillCategory = 'Frontend' | 'Backend' | 'Mobile' | 'Database' | 'Tools';

export const useSkillTranslations = () => {
  const { language } = useTheme();
  const t = translations[language];

  const getSkillData = () => [
    {
      key: 'react',
      name: 'React',
      category: 'Frontend' as const,
      experience: 'Avanzado' as const,
      ...t.skills.react,
    },
    {
      key: 'nodejs',
      name: 'Node.js',
      category: 'Backend' as const,
      experience: 'Intermedio' as const,
      ...t.skills.nodejs,
    },
    {
      key: 'laravel',
      name: 'Laravel',
      category: 'Backend' as const,
      experience: 'Intermedio' as const,
      ...t.skills.laravel,
    },
    {
      key: 'php',
      name: 'PHP',
      category: 'Backend' as const,
      experience: 'Básico' as const,
      ...t.skills.php,
    },
    {
      key: 'reactNative',
      name: 'React Native',
      category: 'Mobile' as const,
      experience: 'Básico' as const,
      ...t.skills.reactNative,
    },
    {
      key: 'mysql',
      name: 'MySQL',
      category: 'Database' as const,
      experience: 'Básico' as const,
      ...t.skills.mysql,
    },
    {
      key: 'python',
      name: 'Python',
      category: 'Backend' as const,
      experience: 'Principiante' as const,
      ...t.skills.python,
    },
    {
      key: 'firebase',
      name: 'Firebase',
      category: 'Database' as const,
      experience: 'Principiante' as const,
      ...t.skills.firebase,
    },
    {
      key: 'htmlCss',
      name: 'HTML & CSS',
      category: 'Frontend' as const,
      experience: 'Avanzado' as const,
      ...t.skills.htmlCss,
    },
    {
      key: 'javascript',
      name: 'JavaScript',
      category: 'Frontend' as const,
      experience: 'Avanzado' as const,
      ...t.skills.javascript,
    },
    {
      key: 'github',
      name: 'Git Hub',
      category: 'Tools' as const,
      experience: 'Intermedio' as const,
      ...t.skills.github,
    }
  ];

  return { skills: getSkillData(), t };
};
