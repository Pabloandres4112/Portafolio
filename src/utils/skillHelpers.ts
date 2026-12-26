import { 
  FaGithub, 
  FaMobile, 
  FaReact, 
  FaNodeJs, 
  FaLaravel, 
  FaPhp, 
  FaPython, 
  FaDatabase, 
  FaHtml5, 
  FaJs, 
  FaFire
} from 'react-icons/fa';

export const getSkillIcon = (key: string) => {
  const iconMap: Record<string, any> = {
    react: FaReact,
    nodejs: FaNodeJs,
    laravel: FaLaravel,
    php: FaPhp,
    reactNative: FaMobile,
    mysql: FaDatabase,
    python: FaPython,
    firebase: FaFire,
    htmlCss: FaHtml5,
    javascript: FaJs,
    github: FaGithub
  };

  return iconMap[key] || FaReact;
};
