import { useEffect } from 'react';
import { IconArrowOut, IconArrowRight, IconClose } from './Icons.jsx';

const items = [
  ['Home', 'home'],
  ['About Me', 'about'],
  ['Case Studies', 'case-studies'],
  ['Insights', 'insights'],
  ['Contact', 'contact'],
];

export default function MenuOverlay({ open, close, setRoute }) {
  useEffect(() => {
    document.body.classList.toggle('locked', open);
  }, [open]);

  return (
    <div className={'menu-overlay ' + (open ? 'open' : '')}>
      <header className="w-full px-6 md:px-10 py-6 flex items-center justify-between">
        <div className="text-2xl md:text-3xl">
          <button
            onClick={() => {
              setRoute({ name: 'home' });
              close();
            }}
            className="flex items-baseline font-display font-extrabold"
          >
            <span className="text-[#8A9BA8]">the</span>
            <span className="text-white">designerd.</span>
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setRoute({ name: 'contact' });
              close();
            }}
            className="pill-btn dark"
          >
            Let's Talk <IconArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={close}
            className="icon-btn"
            style={{ borderColor: 'rgba(255,255,255,.7)', background: 'transparent', color: 'white' }}
            aria-label="Close menu"
          >
            <IconClose />
          </button>
        </div>
      </header>

      <div className="px-6 md:px-10 pt-6">
        <p className="text-[#8A9BA8] text-sm mb-6">Menu</p>
        <nav>
          {items.map(([label, name], i) => (
            <button
              key={name}
              onClick={() => {
                setRoute({ name });
                close();
              }}
              className="menu-item w-full flex items-center justify-between py-5 border-b border-white/10 text-left"
              style={{ transitionDelay: open ? `${i * 60 + 120}ms` : '0ms' }}
            >
              <span className="font-display font-extrabold text-3xl md:text-5xl tracking-tight">{label}</span>
              <span className="w-11 h-11 rounded-full border border-white/30 flex items-center justify-center">
                <IconArrowOut className="w-4 h-4" />
              </span>
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
