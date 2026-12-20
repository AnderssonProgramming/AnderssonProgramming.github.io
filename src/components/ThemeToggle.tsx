import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useCopy } from '../i18n';

const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme();
  const t = useCopy();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="relative rounded-lg border border-gray-300 bg-white/90 p-2 shadow-sm transition-all duration-300 hover:scale-105 hover:border-orange-400 active:scale-95 dark:border-gray-700 dark:bg-gray-800/50 dark:shadow-none dark:hover:border-gray-600"
      aria-label={isDark ? t.theme.toLight : t.theme.toDark}
    >
      <motion.div
        key={isDark ? 'moon' : 'sun'}
        initial={{ rotate: -90, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        transition={{ duration: 0.2 }}
      >
        {isDark ? <Moon className="h-4 w-4 text-orange-400" /> : <Sun className="h-4 w-4 text-orange-700" />}
      </motion.div>
    </button>
  );
};

export default ThemeToggle;
