export default function Logo({ onDark = false, onClick }) {
  return (
    <button onClick={onClick} className="flex items-baseline font-display font-extrabold tracking-tight hover:opacity-80 transition">
      <span className="text-[#8A9BA8]">the</span>
      <span className={onDark ? 'text-white' : 'text-ink'}>designerd.</span>
    </button>
  );
}
