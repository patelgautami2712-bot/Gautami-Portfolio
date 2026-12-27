import { useCallback, useEffect, useState } from 'react';
import { type RoutePath } from './data/portfolio';
import { getPageTitle } from './utils/analytics';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Footer } from './components/Footer';
import { ProjectsPage } from './pages/ProjectsPage';
import { ExperimentsPage } from './pages/ExperimentsPage';
import { AboutPage } from './pages/AboutPage';
import { CaseStudyPage } from './pages/CaseStudyPage';

const VALID_PATHS: RoutePath[] = [
  '/',
  '/experiments',
  '/about',
  '/case-studies/bringing-clarity-to-construction',
  '/case-studies/a-smarter-way-to-navigate-bus-travel',
  '/case-studies/making-upi-spending-easier-to-track',
];

function normalizePath(rawPath: string): RoutePath {
  const cleaned = rawPath.replace(/\/+$/, '') || '/';
  if (VALID_PATHS.includes(cleaned as RoutePath)) {
    return cleaned as RoutePath;
  }
  return '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<RoutePath>(() =>
    normalizePath(window.location.pathname),
  );

  useEffect(() => {
    document.title = getPageTitle(currentPath);
  }, [currentPath]);

  useEffect(() => {
    const onPopState = () => {
      const nextPath = normalizePath(window.location.pathname);
      document.title = getPageTitle(nextPath);
      setCurrentPath(nextPath);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((path: RoutePath) => {
    document.title = getPageTitle(path);
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const scrollToContact = useCallback(() => {
    const footer = document.getElementById('contact-footer');
    if (footer) {
      footer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#04111F]">
      <Navbar
        currentPath={currentPath}
        onNavigate={navigate}
      />

      {currentPath === '/' && (
        <Hero onNavigate={navigate} onContactClick={scrollToContact} />
      )}

      {currentPath === '/' && <ProjectsPage onNavigate={navigate} />}
      {currentPath === '/experiments' && <ExperimentsPage />}
      {currentPath === '/about' && <AboutPage onContactClick={scrollToContact} />}
      {currentPath === '/case-studies/bringing-clarity-to-construction' && (
        <CaseStudyPage projectId="kuro" onNavigate={navigate} />
      )}
      {currentPath === '/case-studies/a-smarter-way-to-navigate-bus-travel' && (
        <CaseStudyPage projectId="easebus" onNavigate={navigate} />
      )}
      {currentPath === '/case-studies/making-upi-spending-easier-to-track' && (
        <CaseStudyPage projectId="cifer" onNavigate={navigate} />
      )}

      <Footer onNavigate={navigate} />
    </div>
  );
}
