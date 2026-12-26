import React, { useState } from 'react';
import { ExternalLink, Github, Layout, Smartphone, Laptop, Globe, Play, Scale, Database, ArrowRight } from 'lucide-react';
import { Project, UIContent } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { Language } from '../i18n';
import GaztrackProDetails from './GaztrackProDetails';
import MindScreenDetails from './MindScreenDetails';
import { content } from '../constants';

interface ProjectsProps {
  projects: Project[];
  ui: UIContent['projects'];
  language: Language;
  onRequestDemo: (message: string) => void;
}

// Projects that open a detail view on click
const DETAILED_PROJECTS = ['Gaztrack Pro', 'Mind Screen'];

// Thumbnail for the project without a screenshot: weighing scale -> app -> ERP
const IntegrationDiagram: React.FC<{ scaleLabel: string }> = ({ scaleLabel }) => {
  const steps = [
    { icon: Scale, label: scaleLabel },
    { icon: Laptop, label: 'WinDev' },
    { icon: Database, label: 'ERP' },
  ];
  return (
    <div className="w-full h-full flex items-center justify-center gap-3 pt-6 bg-gradient-to-br from-blue-50 via-white to-violet-100">
      {steps.map(({ icon: Icon, label }, i) => (
        <React.Fragment key={label}>
          {i > 0 && <ArrowRight size={18} className="mb-6 text-gray-500 rtl:rotate-180" aria-hidden="true" />}
          <div className="flex flex-col items-center gap-2">
            <div className="w-14 h-14 rounded-xl bg-white border border-primary-200 text-primary-600 flex items-center justify-center shadow-sm">
              <Icon size={26} aria-hidden="true" />
            </div>
            <span className="text-xs font-semibold leading-4 text-gray-700">{label}</span>
          </div>
        </React.Fragment>
      ))}
    </div>
  );
};

const Projects: React.FC<ProjectsProps> = ({ projects, ui, language, onRequestDemo }) => {
  const [filter, setFilter] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const mindScreenUi = content[language].ui.mindScreen;

  // Badge text for a project type ('Mobile' | 'Web' | 'Desktop')
  const typeLabel = (type: string) => ui.filters[type.toLowerCase() as keyof typeof ui.filters] ?? type;

  const filteredProjects = filter === 'all'
    ? projects
    : projects.filter(p => {
        const allTypes = p.types ?? [p.type];
        return allTypes.some(t => t.toLowerCase() === filter.toLowerCase());
      });

  // Sort projects so that "Mind Screen" is always first
  const sortedProjects = [...filteredProjects].sort((a, b) => {
    if (a.title === 'Mind Screen') return -1;
    if (b.title === 'Mind Screen') return 1;
    return a.id - b.id; // Secondary sort by id
  });

  const filterButtons = [
    { id: 'all', label: ui.filters.all, icon: Layout },
    { id: 'mobile', label: ui.filters.mobile, icon: Smartphone },
    { id: 'web', label: ui.filters.web, icon: Globe },
    { id: 'desktop', label: ui.filters.desktop, icon: Laptop },
  ];

  return (
    <section id="projects" className="py-24 section-base relative overflow-hidden">
      <div className="absolute top-0 left-1/3 w-[400px] h-[400px] bg-primary-500/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            {ui.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-subtitle mb-12"
          >
            {ui.subtitle}
          </motion.p>

          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {filterButtons.map((btn) => (
              <motion.button
                key={btn.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setFilter(btn.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  filter === btn.id
                    ? 'btn-gradient'
                    : 'card text-gray-500 dark:text-gray-400 hover:text-primary-500'
                }`}
              >
                <btn.icon size={18} />
                {btn.label}
              </motion.button>
            ))}
          </div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-8 max-w-md md:max-w-none mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {sortedProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9, x: 20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.9, x: -20 }}
                transition={{ duration: 0.4 }}
                className={`group rounded-2xl card overflow-hidden flex flex-col ${DETAILED_PROJECTS.includes(project.title) ? 'cursor-pointer' : ''}`}
                onClick={() => {
                  if (DETAILED_PROJECTS.includes(project.title)) setSelectedProject(project.title);
                }}
              >
                {project.title === 'Mind Screen' ? (
                  /* ── Special Mind Screen card ── */
                  <>
                    <div className="relative aspect-video flex-shrink-0 rounded-t-2xl overflow-hidden bg-gradient-to-br from-blue-50 via-white to-violet-100 flex items-center justify-center">
                      <motion.img
                        src={project.image}
                        alt={project.title}
                        className="h-[62%] w-auto object-contain"
                        whileHover={{ scale: 1.08 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                      />
                      {/* Type badge */}
                      <div className="absolute top-4 end-4 flex gap-1.5">
                        {(project.types ?? [project.type]).map((t) => (
                          <span key={t} className="gloss px-3 py-1 rounded-full text-xs font-bold text-white bg-primary-500/90">{typeLabel(t)}</span>
                        ))}
                      </div>
                    </div>
                    <div className="p-6 xl:p-8 flex flex-col flex-1 rounded-b-2xl">
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary-400 transition-colors">
                        {project.title}
                      </h3>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {project.playStoreUrl && (
                          <a
                            href={project.playStoreUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20 hover:bg-emerald-100 dark:hover:bg-emerald-500/20 transition-colors"
                          >
                            <Play size={11} />
                            Android — {mindScreenUi.androidAvailable}
                          </a>
                        )}
                        <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-500/20">
                          iOS — {mindScreenUi.comingSoon}
                        </span>
                        {project.websiteUrl && (
                          <a
                            href={project.websiteUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-violet-50 dark:bg-violet-500/10 text-violet-600 dark:text-violet-400 border border-violet-200 dark:border-violet-500/20 hover:bg-violet-100 dark:hover:bg-violet-500/20 transition-colors"
                          >
                            <Globe size={11} />
                            {mindScreenUi.websiteCardBadge}
                          </a>
                        )}
                      </div>
                      <p className="text-gray-500 dark:text-gray-400 mb-4 text-sm leading-relaxed line-clamp-4">{project.description}</p>
                      {project.websiteUrl && (
                        <a
                          href={project.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="mb-4 inline-flex items-center gap-1.5 w-fit text-xs font-bold text-violet-600 dark:text-violet-400 hover:underline"
                        >
                          <ExternalLink size={13} />
                          mind-screen.com
                        </a>
                      )}
                      <div className="mt-auto flex flex-wrap gap-2">
                        {project.techStack.map((tech) => (
                          <span key={tech} className="px-3 py-1 rounded-full bg-primary-50 dark:bg-primary-500/10 border border-primary-100 dark:border-primary-500/25 text-primary-600 dark:text-primary-300 text-xs font-medium">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  /* ── Standard project card ── */
                  <>
                    {/* Image */}
                    <div className="relative aspect-video flex-shrink-0 overflow-hidden rounded-t-2xl">
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <IntegrationDiagram scaleLabel={ui.scaleLabel} />
                      )}
                      <div className="absolute inset-0 bg-primary-500/0 group-hover:bg-primary-500/10 transition-colors duration-300" />

                      <div className="absolute inset-0 flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="flex gap-3 w-full">
                          {project.demoUrl && (
                            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="flex-1 btn-gradient py-2.5 text-sm flex items-center justify-center gap-2" onClick={(e) => e.stopPropagation()}>
                              <ExternalLink size={16} />
                              {ui.demoBtn}
                            </a>
                          )}
                          {project.sourceUrl && (
                            <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className="gloss flex-1 bg-white/10 backdrop-blur-md text-white py-2.5 rounded-full font-bold text-sm flex items-center justify-center gap-2 hover:bg-white/20 transition-colors border border-white/20" onClick={(e) => e.stopPropagation()}>
                              <Github size={16} />
                              {ui.sourceBtn}
                            </a>
                          )}
                        </div>
                      </div>

                      {/* Type badge(s) */}
                      <div className="absolute top-4 end-4 flex gap-1.5">
                        {(project.types ?? [project.type]).map((t) => (
                          <span
                            key={t}
                            className={`gloss px-3 py-1 rounded-full text-xs font-bold text-white ${
                              t.toLowerCase() === 'web'
                                ? 'bg-indigo-500/90'
                                : 'bg-primary-500/90'
                            }`}
                          >
                            {typeLabel(t)}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 xl:p-8 flex flex-col flex-1 rounded-b-2xl">
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-primary-500 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-gray-500 dark:text-gray-400 mb-6 text-sm leading-relaxed line-clamp-4">{project.description}</p>
                      <div className="mt-auto flex flex-wrap gap-2">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 rounded-full bg-primary-50 dark:bg-primary-500/10 border border-primary-100 dark:border-primary-500/25 text-primary-600 dark:text-primary-300 text-xs font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject === 'Gaztrack Pro' && (
          <GaztrackProDetails language={language} onClose={() => setSelectedProject(null)} onRequestDemo={onRequestDemo} />
        )}
        {selectedProject === 'Mind Screen' && (
          <MindScreenDetails language={language} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
