export default function CTABand({ setRoute }) {
  return (
    <section className="bg-soft py-20 md:py-28 text-center px-6">
      <p className="text-muted text-sm mb-4">Got a problem?</p>
      <h2 className="font-display font-extrabold text-4xl md:text-6xl tracking-tight leading-[1.05]">
        <button onClick={() => setRoute({ name: 'contact' })} className="text-accent hover:text-ink transition italic-ish">
          Let's Build
        </button>{' '}
        <span className="text-ink">Impactful</span>
        <br />
        <span className="text-ink">Products</span>
      </h2>
    </section>
  );
}
