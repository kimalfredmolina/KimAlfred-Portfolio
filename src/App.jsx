import { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

import ProfilePage from './components/ProfilePage';
import AboutPage from './components/AboutPage';
import SkillsPage from './components/SkillsPage';
import ExperiencePage from './components/ExperiencePage';
import ProjectsPage from './components/ProjectsPage';
import AllProjectsPage from './components/AllProjectsPage';
import CertificatesPage from './components/CertificatesPage';
import AllCertificatesPage from './components/AllCertificatesPage';
import Footer from './components/Footer';
import Antigravity from './components/Antigravity';

const App = () => {
  const [isDark, setIsDark] = useState(true);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (pathname === '/experience') {
      document.body.scrollTo({ top: 0, behavior: 'instant' });
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else if (pathname === '/' && hash === '#experience') {
      document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [pathname, hash]);

  return (
    <>
      <div className={`fixed top-0 left-0 w-screen h-screen -z-20 transition-colors duration-500 ${isDark ? 'bg-[#09090b]' : 'bg-[#fafafa]'}`} />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <ProfilePage isDark={isDark} setIsDark={setIsDark} />
              <AboutPage isDark={isDark} />
              <SkillsPage isDark={isDark} />
              <ProjectsPage isDark={isDark} />
              <CertificatesPage isDark={isDark} />
              <Footer isDark={isDark} />
            </>
          }
        />

        <Route
          path="/experience"
          element={<ExperiencePage isDark={isDark} />}
        />

        <Route
          path="/allprojects"
          element={<AllProjectsPage isDark={isDark} />}
        />

        <Route
          path="/allcertificates"
          element={<AllCertificatesPage isDark={isDark} />}
        />
      </Routes>
    </>
  );
};

export default App;
