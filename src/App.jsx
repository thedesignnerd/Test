import { useEffect, useState } from 'react';
import TopNav from './components/TopNav.jsx';
import MenuOverlay from './components/MenuOverlay.jsx';
import HomePage from './pages/Home.jsx';
import AboutPage from './pages/About.jsx';
import CaseStudiesPage from './pages/CaseStudies.jsx';
import CaseDetailPage from './pages/CaseDetail.jsx';
import InsightsPage from './pages/Insights.jsx';
import ContactPage from './pages/Contact.jsx';

const TITLES = {
  home: 'Home',
  about: 'About Me',
  'case-studies': 'Case Studies',
  'case-detail': 'Case Study',
  insights: 'Insights',
  contact: 'Contact',
};

const getInitialTheme = () => {
  try {
    const saved = localStorage.getItem('td_theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore
  }
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
};

export default function App() {
  const [route, setRouteRaw] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('td_route')) || { name: 'home' };
    } catch {
      return { name: 'home' };
    }
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(getInitialTheme);

  const setRoute = (r) => {
    setRouteRaw(r);
    localStorage.setItem('td_route', JSON.stringify(r));
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem('td_theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    document.title = `thedesignerd. — ${TITLES[route.name] || 'Portfolio'}`;
  }, [route]);

  const pageProps = { setRoute };

  return (
    <div data-screen-label={`${route.name}`}>
      <TopNav
        setRoute={setRoute}
        openMenu={() => setMenuOpen(true)}
        theme={theme}
        toggleTheme={toggleTheme}
      />
      {route.name === 'home' && <HomePage {...pageProps} />}
      {route.name === 'about' && <AboutPage {...pageProps} />}
      {route.name === 'case-studies' && <CaseStudiesPage {...pageProps} />}
      {route.name === 'case-detail' && <CaseDetailPage {...pageProps} id={route.id} />}
      {route.name === 'insights' && <InsightsPage {...pageProps} />}
      {route.name === 'contact' && <ContactPage {...pageProps} />}

      <MenuOverlay open={menuOpen} close={() => setMenuOpen(false)} setRoute={setRoute} />
    </div>
  );
}
