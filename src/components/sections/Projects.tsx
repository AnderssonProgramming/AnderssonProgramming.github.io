import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';
import type { ProjectCategory } from '../../data/projects';
import { useLanguage, en, es } from '../../contexts/LanguageContext';
import { useTheme } from '../../contexts/ThemeContext';
import { projects } from '../../data/projects';

const Projects = () => {
  const { isEnglish } = useLanguage();
  const { isDark } = useTheme();
  const t = isEnglish ? en : es;

  const [activeCategory, setActiveCategory] = useState<ProjectCategory | 'all'>('all');

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const categories: { id: ProjectCategory | 'all'; label: string }[] = [
    { id: 'all', label: t.projects.filters.all },
    { id: 'featured', label: t.projects.filters.featured },
    { id: 'ai-ml', label: t.projects.filters['ai-ml'] },
    { id: 'cloud-architecture', label: t.projects.filters['cloud-architecture'] },
    { id: 'security', label: t.projects.filters.security },
    { id: 'fullstack', label: t.projects.filters.fullstack },
    { id: 'game', label: t.projects.filters.game },
  ];

  const filteredProjects = activeCategory === 'all'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  const ProjectCard = ({ project }: { project: typeof projects[0] }) => (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.3 }}
      className={`group relative overflow-hidden rounded-xl sm:rounded-2xl border transition-all duration-500 hover:scale-[1.02] ${
        project.featured
          ? isDark
            ? 'border-blue-500/50 bg-gradient-to-br from-blue-900/20 to-purple-900/20'
            : 'border-blue-400 bg-gradient-to-br from-blue-100 to-purple-100 shadow-lg'
          : isDark
            ? 'border-gray-800 bg-gray-900/50 hover:border-blue-500/30'
            : 'border-gray-200 bg-white shadow-sm hover:border-blue-400 hover:shadow-md'
      }`}
    >
      {/* Featured Badge */}
      {project.featured && (
        <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 px-2 sm:px-3 py-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full text-[10px] sm:text-xs font-semibold text-white">
          🏆 {isEnglish ? 'Featured' : 'Destacado'}
        </div>
      )}

      {/* Content */}
      <div className="p-4 sm:p-6">
        {/* Icon */}
        <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">{project.image}</div>

        {/* Title */}
        <h3 className={`text-lg sm:text-xl font-bold mb-2 transition-colors ${
          isDark
            ? 'text-white group-hover:text-blue-400'
            : 'text-gray-900 group-hover:text-blue-600'
        }`}>
          {project.title}
        </h3>

        {/* Description */}
        <p className={`text-xs sm:text-sm mb-3 sm:mb-4 leading-relaxed ${
          isDark ? 'text-gray-400' : 'text-gray-600'
        }`}>
          {isEnglish ? project.description.en : project.description.es}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-6">
          {project.tags.map((tag) => (
            <span
              key={`tag-${tag}`}
              className={`px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-md text-[10px] sm:text-xs ${
                isDark
                  ? 'bg-gray-800 text-gray-400'
                  : 'bg-gray-100 text-gray-600 border border-gray-200'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {project.links.map((link) => (
            <a
              key={`link-${link.name}`}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg text-[10px] sm:text-xs transition-all duration-300 ${
                isDark
                  ? 'bg-gray-800 hover:bg-blue-600 text-gray-300 hover:text-white'
                  : 'bg-gray-100 hover:bg-blue-600 text-gray-700 hover:text-white border border-gray-200 hover:border-blue-600'
              }`}
            >
              <Github className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              {link.name}
            </a>
          ))}
        </div>
      </div>

      {/* Hover Gradient Effect */}
      <div className={`absolute inset-0 bg-gradient-to-t opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none ${
        isDark ? 'from-blue-600/5 to-transparent' : 'from-blue-100/50 to-transparent'
      }`}></div>
    </motion.div>
  );

  return (
    <section id="projects" className="py-16 sm:py-24 relative">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          className="max-w-6xl mx-auto"
          initial="initial"
          whileInView="animate"
          viewport={{ once: false, amount: 0.1 }}
          variants={staggerContainer}
        >
          {/* Section Header */}
          <motion.div variants={fadeInUp} className="text-center mb-10 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
              <span className={isDark ? 'text-gray-400' : 'text-gray-500'}>{t.projects.titlePrefix}</span>{' '}
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">{t.projects.titleSuffix}</span>
            </h2>
            <p className={`text-base sm:text-lg max-w-2xl mx-auto px-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              {t.projects.subtitle}
            </p>
          </motion.div>

          {/* Category Filters */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10 sm:mb-16"
          >
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat.id
                    ? isDark
                      ? 'bg-blue-600 text-white'
                      : 'bg-blue-600 text-white'
                    : isDark
                      ? 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                      : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </motion.div>

          {/* Projects Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8"
            variants={staggerContainer}
          >
            <AnimatePresence>
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </AnimatePresence>
          </motion.div>

          {/* View All Link */}
          <motion.div
            variants={fadeInUp}
            className="text-center mt-12 sm:mt-16"
          >
            <a
              href="https://github.com/AnderssonProgramming?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 border rounded-xl text-sm sm:text-base transition-all duration-300 ${
                isDark
                  ? 'border-gray-700 hover:border-blue-500 text-gray-400 hover:text-white hover:bg-blue-500/10'
                  : 'border-gray-300 hover:border-blue-500 text-gray-600 hover:text-blue-600 hover:bg-blue-50'
              }`}
            >
              <Github className="w-4 h-4 sm:w-5 sm:h-5" />
              {t.projects.viewAll}
              <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
