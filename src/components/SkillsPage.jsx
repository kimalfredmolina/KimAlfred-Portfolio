import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Briefcase } from 'lucide-react';
import { EXPERIENCES } from '../constants/experiences';
import { getIconPath } from '../constants/icons';
import ExperienceTimeline from './ExperienceTimeline';

const SkillsPage = ({ isDark }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.4,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const skills = {
    '• Programming Languages': [
      { name: 'HTML' }, { name: 'CSS' }, { name: 'JavaScript' },
      { name: 'TypeScript' }, { name: 'Python' }, { name: 'PHP' },
      { name: 'Java' }, { name: 'C#' }, { name: 'VB.Net' },
    ],
    '• Frameworks': [
      { name: 'React.js' }, { name: 'React Native' }, { name: 'Tailwind CSS' },
      { name: 'Django' }, { name: 'Node.js' }, { name: 'Express.js' }, { name: 'Next.js' }, { name: 'Nest.js' },
    ],
    '• Database Management': [
      { name: 'MySQL' }, { name: 'Firebase' }, { name: 'MongoDB' }, { name: 'Supabase' }, { name: 'PostgreSQL' },
    ],
    '• Tools': [
      { name: 'Git' }, { name: 'Github' }, { name: 'Postman' }, { name: 'Prisma ORM' }, { name: 'Figma' },
      { name: 'Jest' }, { name: 'Expo' }, { name: 'TablePlus' }, { name: 'ClickUp' }, { name: 'Jira' },
    ],
    '• DevOps': [
      { name: 'Docker' }, { name: 'Github Actions' }, { name: 'CI/CD' },
    ],
    '• Hosting & Deployment': [
      { name: 'Cloudflare' }, { name: 'DigitalOcean' }, { name: 'Vercel' }, { name: 'Render' }, 
    ],
    '• Software Engineering': [
      { name: 'SDLC' }, { name: 'Agile' },
    ],
  };

  return (
    <div
      id="skills"
      className={`transition-colors duration-500 bg-transparent`}
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto px-6 pt-0.5 pb-6 grid lg:grid-cols-2 gap-4 items-start"
      >
        {/* ── Skills Card ── */}
        <motion.div
          variants={itemVariants}
          whileHover={{ y: -4 }}
          className={`portfolio-card group relative p-8 rounded-2xl overflow-hidden transition-all duration-300
            ${isDark
              ? 'bg-neutral-900/90'
              : 'bg-white'
            }`}
        >
          <div className={`absolute top-4 left-0 w-1 h-20 rounded-r-full transition-colors duration-300 ${isDark ? 'bg-neutral-700 group-hover:bg-red-500' : 'bg-neutral-300 group-hover:bg-red-600'}`} />

          <h2 className={`text-2xl font-bold mb-6 tracking-tight ${isDark ? 'text-white' : 'text-neutral-900'}`}>
            Technical Skills
          </h2>

          <div className="space-y-6">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category}>
                <h3 className={`text-sm font-bold mb-3 uppercase tracking-wider ${isDark ? 'text-neutral-400' : 'text-neutral-500'}`}>
                  {category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ scale: 1.05 }}
                      className={`group/skill flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium shadow-sm transition-all duration-200 border
                        ${isDark
                          ? 'bg-neutral-800/90 text-neutral-300 border-neutral-700/60 hover:bg-red-600 hover:text-white hover:border-red-600'
                          : 'bg-neutral-100 text-neutral-700 border-neutral-200 hover:bg-red-600 hover:text-white hover:border-red-600'
                        }`}
                    >
                      {getIconPath(skill.name) && (
                        <img src={getIconPath(skill.name)} alt={skill.name} className="w-5 h-5 object-contain" />
                      )}
                      <span>{skill.name}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── Experience Card ── */}
        <motion.div
          variants={itemVariants}
          whileHover={{ y: -4 }}
          id="experience"
          className={`portfolio-card group relative scroll-mt-6 p-8 rounded-2xl overflow-hidden transition-all duration-300 h-fit
            ${isDark
              ? 'bg-neutral-900/90'
              : 'bg-white'
            }`}
        >
          <div className={`absolute top-4 left-0 w-1 h-20 rounded-r-full transition-colors duration-300 ${isDark ? 'bg-neutral-700 group-hover:bg-red-500' : 'bg-neutral-300 group-hover:bg-red-600'}`} />

          <h2 className={`text-2xl font-bold mb-6 tracking-tight ${isDark ? 'text-white' : 'text-neutral-900'}`}>
            Experience
          </h2>

          <ExperienceTimeline isDark={isDark} experiences={EXPERIENCES.slice(0, 2)} compact />

          <div className={`mt-6 border-t pt-5 text-center ${isDark ? 'border-neutral-800' : 'border-neutral-200'}`}>
            <Link
              to="/experience"
              className={`group/experience-link relative inline-flex h-12 items-center justify-center overflow-hidden rounded-xl px-8 font-medium transition-all duration-300 border border-red-500/80 shadow-lg shadow-red-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 ${
                isDark
                  ? 'bg-neutral-900 text-white hover:bg-red-600 hover:border-red-500 hover:shadow-[0_0_30px_rgba(239,68,68,0.4)] focus-visible:ring-offset-neutral-900'
                  : 'bg-white text-neutral-900 hover:bg-red-600 hover:text-white hover:border-red-500 hover:shadow-[0_0_30px_rgba(239,68,68,0.3)] focus-visible:ring-offset-white'
              }`}
            >
              <div className="flex items-center gap-2 translate-x-0 opacity-100 transition-all duration-500 group-hover/experience-link:-translate-x-[150%] group-hover/experience-link:opacity-0">
                <Briefcase size={18} aria-hidden="true" />
                <span>Full Experience</span>
              </div>
              <div
                aria-hidden="true"
                className="absolute flex items-center gap-2 translate-x-[150%] opacity-0 transition-all duration-500 group-hover/experience-link:translate-x-0 group-hover/experience-link:opacity-100 text-white"
              >
                <span>Explore</span>
                <ArrowRight size={20} />
              </div>
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default SkillsPage;
