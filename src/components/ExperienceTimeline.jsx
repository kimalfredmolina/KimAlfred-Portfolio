import { useId, useState } from 'react';
import { motion } from 'framer-motion';
import { getIconPath } from '../constants/icons';

const ExperienceTimeline = ({ isDark, experiences, compact = false }) => {
  const RoleHeading = compact ? 'h3' : 'h2';
  const timelineId = useId();
  const [expandedExperiences, setExpandedExperiences] = useState({});

  const toggleExpanded = (experienceKey) => {
    setExpandedExperiences((previous) => ({
      ...previous,
      [experienceKey]: !previous[experienceKey],
    }));
  };

  return (
    <div className={compact ? 'space-y-8' : 'space-y-10'}>
      {experiences.map((experience, index) => {
        const experienceKey = `${experience.company}-${experience.role}-${experience.year}`;
        const descriptionId = `${timelineId}-${index}`;
        const words = experience.description.trim().split(/\s+/);
        const canExpand = compact && words.length > 30;
        const isExpanded = Boolean(expandedExperiences[experienceKey]);
        const description = canExpand && !isExpanded
          ? `${words.slice(0, 30).join(' ')}...`
          : experience.description;
        const highlights = description
          .split('\u2022')
          .map((highlight) => highlight.trim())
          .filter(Boolean);
        const isCurrent = /\bpresent\b/i.test(experience.year);

        return (
          <motion.article
            key={experienceKey}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.3 }}
            className={`group/item relative min-w-0 border-l-2 pl-6 last:border-transparent ${
              isDark ? 'border-neutral-800' : 'border-neutral-200'
            }`}
          >
            <span
              aria-hidden="true"
              className={`absolute -left-[9px] top-1.5 h-4 w-4 rounded-full shadow-md ring-[3px] transition-colors duration-300 ${
                isDark
                  ? 'bg-neutral-500 ring-[#09090b] group-hover/item:bg-red-500 group-focus-within/item:bg-red-500'
                  : 'bg-neutral-400 ring-white group-hover/item:bg-red-600 group-focus-within/item:bg-red-600'
              }`}
            />

            <div className="mb-2 flex flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <RoleHeading className={`min-w-0 font-bold leading-snug ${compact ? 'text-lg' : 'text-xl'} ${
                isDark ? 'text-neutral-200' : 'text-neutral-800'
              }`}>
                {experience.role}
              </RoleHeading>
              <span className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 text-xs font-bold shadow-sm transition-colors duration-300 ${
                isDark
                  ? 'border-neutral-700 bg-neutral-800 text-neutral-200 group-hover/item:border-red-600 group-hover/item:bg-red-600 group-hover/item:text-white group-focus-within/item:border-red-600 group-focus-within/item:bg-red-600 group-focus-within/item:text-white'
                  : 'border-neutral-200 bg-neutral-100 text-neutral-800 group-hover/item:border-red-600 group-hover/item:bg-red-600 group-hover/item:text-white group-focus-within/item:border-red-600 group-focus-within/item:bg-red-600 group-focus-within/item:text-white'
              }`}>
                {isCurrent && (
                  <span aria-hidden="true" className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75 motion-reduce:animate-none" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
                  </span>
                )}
                {experience.year}
              </span>
            </div>

            <p className={`mb-2 text-sm font-semibold transition-colors duration-200 ${
              isDark
                ? 'text-neutral-400 group-hover/item:text-red-400 group-focus-within/item:text-red-400'
                : 'text-neutral-600 group-hover/item:text-red-600 group-focus-within/item:text-red-600'
            }`}>
              {experience.company}
            </p>

            <div className={`mb-3 border-t ${isDark ? 'border-neutral-800' : 'border-neutral-100'}`} />

            <ul id={descriptionId} className={`mb-3 space-y-2 text-sm leading-relaxed ${
              isDark ? 'text-neutral-400' : 'text-neutral-600'
            }`}>
              {highlights.map((highlight, highlightIndex) => (
                <li key={highlightIndex} className="flex gap-2">
                  <span aria-hidden="true" className={`transition-colors duration-200 ${
                    isDark
                      ? 'text-neutral-600 group-hover/item:text-red-500 group-focus-within/item:text-red-500'
                      : 'text-neutral-400 group-hover/item:text-red-600 group-focus-within/item:text-red-600'
                  }`}>
                    {'\u2022'}
                  </span>
                  <span>
                    {highlight}
                    {canExpand && highlightIndex === highlights.length - 1 && (
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        aria-controls={descriptionId}
                        onClick={() => toggleExpanded(experienceKey)}
                        className={`ml-1 rounded-sm font-semibold underline transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${
                          isDark
                            ? 'text-neutral-300 hover:text-red-400 group-hover/item:text-red-400'
                            : 'text-neutral-700 hover:text-red-600 group-hover/item:text-red-600'
                        }`}
                      >
                        {isExpanded ? 'See Less' : 'See More'}
                      </button>
                    )}
                  </span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2">
              {experience.technologies.map((tech) => (
                <span
                  key={tech}
                  className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium shadow-sm transition-colors duration-200 ${
                    isDark
                      ? 'border-neutral-700/60 bg-neutral-800/90 text-neutral-300 hover:border-red-500/60 hover:text-white'
                      : 'border-neutral-200 bg-neutral-100 text-neutral-700 hover:border-red-500/60 hover:text-black'
                  }`}
                >
                  {getIconPath(tech) && <img src={getIconPath(tech)} alt="" className="h-4 w-4 object-contain" />}
                  {tech}
                </span>
              ))}
            </div>
          </motion.article>
        );
      })}
    </div>
  );
};

export default ExperienceTimeline;
