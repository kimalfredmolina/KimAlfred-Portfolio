import { Link } from 'react-router-dom';
import { ArrowLeft, Briefcase } from 'lucide-react';
import ExperienceTimeline from './ExperienceTimeline';
import Footer from './Footer';
import { EXPERIENCES } from '../constants/experiences';

const ExperiencePage = ({ isDark }) => {
  return (
    <div className="min-h-screen bg-transparent">
      <main className="max-w-4xl mx-auto px-6 py-16 sm:py-20">
        <Link
          to="/#experience"
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border border-red-500/80 shadow-md shadow-red-500/10 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 ${
            isDark
              ? 'bg-neutral-900 text-neutral-300 hover:text-white hover:border-red-500 hover:bg-neutral-800 hover:shadow-[0_0_15px_rgba(239,68,68,0.4)] focus-visible:ring-offset-neutral-950'
              : 'bg-white text-neutral-700 hover:text-black hover:border-red-500 hover:bg-neutral-50 hover:shadow-[0_0_15px_rgba(239,68,68,0.3)] focus-visible:ring-offset-white'
          }`}
        >
          <ArrowLeft size={18} aria-hidden="true" />
          Back to Home
        </Link>

        <header className="mt-10 mb-10">
          <h1
            className={`flex items-center gap-3 text-3xl sm:text-4xl font-bold tracking-tight ${
              isDark ? 'text-white' : 'text-neutral-900'
            }`}
          >
            <Briefcase className="h-8 w-8 shrink-0 text-red-500" aria-hidden="true" />
            Full Experience Story
          </h1>
          <p className={`mt-4 max-w-2xl text-base ${isDark ? 'text-neutral-400' : 'text-neutral-600'}`}>
            My roles, responsibilities, and the technologies I’ve worked with.
          </p>
        </header>

        <section
          aria-label="Complete work experience"
          className={`portfolio-card rounded-2xl p-6 sm:p-8 ${isDark ? 'bg-neutral-900/90' : 'bg-white'}`}
        >
          <ExperienceTimeline isDark={isDark} experiences={EXPERIENCES} />
        </section>
      </main>
      <Footer isDark={isDark} />
    </div>
  );
};

export default ExperiencePage;
