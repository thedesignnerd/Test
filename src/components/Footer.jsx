import { useState } from 'react';
import { IconArrowOut, IconLinkedIn, IconBehance, IconMedium } from './Icons.jsx';

export default function Footer({ setRoute }) {
  const [email, setEmail] = useState('');

  const onSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setEmail('');
      alert("Thanks! I'll be in touch.");
    }
  };

  return (
    <footer className="bg-dark text-white px-6 md:px-10 pt-14 pb-8">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10">
        <div>
          <div className="flex items-baseline font-display font-extrabold text-5xl md:text-6xl tracking-tight">
            <span className="text-[#8A9BA8]">the</span>
            <span>designerd.</span>
          </div>
          <p className="text-darkmuted mt-3 text-sm">A Product Designer in Ghana.</p>

          <p className="text-[#8A9BA8] mt-10 mb-4 text-sm">Page List</p>
          <div className="grid grid-cols-2 gap-y-2 gap-x-8 max-w-sm">
            {[
              ['Home', 'home'],
              ['About Me', 'about'],
              ['Case Studies', 'case-studies'],
              ['Insights', 'insights'],
              ['Contact', 'contact'],
            ].map(([label, name]) => (
              <button key={name} onClick={() => setRoute({ name })} className="text-left hover:text-[#8A9BA8] transition">
                {label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-display font-bold text-xl md:text-2xl mb-5">Stay connected with me.</h3>
          <form onSubmit={onSubmit} className="relative max-w-md mb-6">
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Send a message"
              className="w-full bg-transparent border border-[#2a2f34] rounded-full py-3 pl-5 pr-14 text-sm placeholder-[#6B7680] focus:border-white"
            />
            <button
              type="submit"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-[#2a2f34] flex items-center justify-center hover:bg-white hover:text-dark transition"
            >
              <IconArrowOut className="w-4 h-4" />
            </button>
          </form>
          <div className="flex gap-4 text-white/90">
            <a href="#" className="w-9 h-9 flex items-center justify-center hover:text-[#8A9BA8]">
              <IconLinkedIn className="w-5 h-5" />
            </a>
            <a href="#" className="w-9 h-9 flex items-center justify-center hover:text-[#8A9BA8]">
              <IconBehance className="w-5 h-5" />
            </a>
            <a href="#" className="w-9 h-9 flex items-center justify-center hover:text-[#8A9BA8]">
              <IconMedium className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-14 pt-6 border-t border-white/10 text-center text-[#8A9BA8] text-sm">
        ©2026. thedesignerd.
      </div>
    </footer>
  );
}
