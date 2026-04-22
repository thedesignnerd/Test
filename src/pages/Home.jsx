import CTABand from '../components/CTABand.jsx';
import Footer from '../components/Footer.jsx';
import { IconArrowOut, IconArrowRight } from '../components/Icons.jsx';
import { INSIGHTS, PROJECTS } from '../data.js';

export default function HomePage({ setRoute }) {
  return (
    <main className="page-enter">
      <section className="px-6 md:px-10 pt-2 pb-16 max-w-[1100px] mx-auto">
        <p className="text-muted text-sm mb-4">Hi, I'm Edem.</p>
        <h1 className="font-display font-extrabold text-5xl md:text-7xl leading-[1.02] tracking-tight max-w-4xl">
          Creating Solutions, One
          <br />
          Design at a Time
        </h1>
        <p className="text-muted max-w-xl mt-6 text-[15px] leading-relaxed">
          A Product Designer focused on clarity, craft, shipping, and translating messy real-world problems into simple, delightful experiences.
        </p>
        <button onClick={() => setRoute({ name: 'about' })} className="pill-btn mt-6">
          Get to Know Me <IconArrowRight className="w-3.5 h-3.5" />
        </button>
      </section>

      <section className="px-6 md:px-10 max-w-[1100px] mx-auto mt-4 mb-28">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display font-extrabold text-3xl md:text-4xl tracking-tight">Featured Case Studies</h2>
          <button onClick={() => setRoute({ name: 'case-studies' })} className="pill-btn">
            View All
          </button>
        </div>
        <div className="flex flex-col gap-5 stagger">
          {PROJECTS.slice(0, 3).map((p) => (
            <button
              key={p.id}
              onClick={() => setRoute({ name: 'case-detail', id: p.id })}
              className="grid grid-cols-[1fr,1.1fr] md:grid-cols-[1.2fr,1fr] gap-6 md:gap-10 items-center text-left group"
            >
              <div className="placeholder-tile aspect-[16/9] group-hover:opacity-90 transition-all group-hover:-translate-y-0.5" />
              <div>
                <p className="font-display font-bold text-xl md:text-2xl">{p.name}</p>
                <p className="text-muted text-sm mt-1">{p.summary}</p>
                <div className="flex justify-end mt-2">
                  <span className="circle-arrow">
                    <IconArrowOut className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="px-6 md:px-10 max-w-[1100px] mx-auto my-28 md:my-36">
        <div className="grid md:grid-cols-[1.2fr,1fr] gap-10">
          <div>
            <h2 className="font-display font-extrabold text-4xl md:text-6xl leading-[1.02] tracking-tight">
              Building scalable,
              <br />
              user-centered
              <br />
              digital products.
            </h2>
            <p className="text-muted mt-6 max-w-md text-[15px] leading-relaxed">
              I work at the intersection of design, technology, and strategy, transforming complex ideas into intuitive products that deliver measurable impact.
            </p>
            <button onClick={() => setRoute({ name: 'about' })} className="pill-btn mt-6">
              About me <IconArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="md:pt-4">
            <p className="text-[#8A9BA8] font-display font-bold uppercase tracking-wider text-xs leading-loose">
              UX/UI
              <br />
              DESIGN SYSTEMS
              <br />
              GRAPHIC DESIGN
              <br />
              PRODUCT & WEB DESIGN
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 border-t border-b border-line" style={{ borderColor: 'rgb(255, 255, 255)' }}>
        <p className="text-center text-muted text-sm mb-6">Tools</p>
        <div className="marquee">
          <div className="marquee-track">
            {[...Array(2)].flatMap((_, rep) =>
              ['Atlassian', 'Figma', 'Adobe', 'Microsoft', 'Google', 'Notion', 'Miro', 'Framer'].map((t, i) => (
                <span key={rep + '-' + i} className="font-display font-extrabold text-2xl md:text-3xl text-ink opacity-80 whitespace-nowrap">
                  {t}
                </span>
              ))
            )}
          </div>
        </div>
      </section>

      <section className="px-6 md:px-10 max-w-[1100px] mx-auto mt-24 mb-24">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display font-extrabold text-3xl md:text-4xl tracking-tight">Insights</h2>
          <button onClick={() => setRoute({ name: 'insights' })} className="pill-btn">
            View All Insights
          </button>
        </div>
        <div className="grid md:grid-cols-3 gap-6 stagger">
          {INSIGHTS.map((i) => (
            <button key={i.id} onClick={() => setRoute({ name: 'insights' })} className="text-left group">
              <div className="placeholder-tile aspect-[4/5] mb-4 group-hover:-translate-y-0.5 transition" />
              <p className="font-display font-bold text-lg">{i.topic}</p>
              <p className="text-muted text-sm mt-1">{i.summary}</p>
            </button>
          ))}
        </div>
      </section>

      <CTABand setRoute={setRoute} />
      <Footer setRoute={setRoute} />
    </main>
  );
}
