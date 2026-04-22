import Logo from './Logo.jsx';
import { IconArrowRight, IconMenu, IconMoon, IconSun } from './Icons.jsx';

export default function TopNav({ setRoute, openMenu, theme, toggleTheme, logoSize = 'sm' }) {
  return (
    <header className="w-full px-6 md:px-10 py-6 flex items-center justify-between">
      <div className={logoSize === 'lg' ? 'text-2xl md:text-3xl' : 'text-lg md:text-xl'}>
        <Logo onClick={() => setRoute({ name: 'home' })} />
      </div>
      <div className="flex items-center gap-2">
        <button onClick={() => setRoute({ name: 'contact' })} className="pill-btn">
          Let's Talk <IconArrowRight className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={toggleTheme}
          className="icon-btn theme-toggle"
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? <IconSun /> : <IconMoon />}
        </button>
        <button onClick={openMenu} className="icon-btn" aria-label="Open menu">
          <IconMenu />
        </button>
      </div>
    </header>
  );
}
