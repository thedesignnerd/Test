/* thedesignerd. — multipage portfolio prototype */
const { useState, useEffect, useRef, useMemo } = React;

/* ---------- Icons ---------- */
const IconArrowOut = ({ className = "" }) =>
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M7 17L17 7M9 7h8v8" />
  </svg>;

const IconArrowRight = ({ className = "" }) =>
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>;

const IconMenu = ({ className = "" }) =>
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className={className}>
    <path d="M4 8h16M4 16h16" />
  </svg>;

const IconClose = ({ className = "" }) =>
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className={className}>
    <path d="M6 6l12 12M18 6l-12 12" />
  </svg>;

const IconLinkedIn = ({ className = "" }) =>
<svg viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.22 8h4.56v14H.22V8zm7.64 0h4.37v1.92h.06c.61-1.15 2.1-2.37 4.32-2.37 4.62 0 5.47 3.04 5.47 7v7.45h-4.56v-6.6c0-1.58-.03-3.6-2.2-3.6-2.2 0-2.54 1.72-2.54 3.49V22H7.86V8z" /></svg>;

const IconBehance = ({ className = "" }) =>
<svg viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M7.8 11c1.1-.5 1.7-1.4 1.7-2.6 0-2.3-1.7-3.3-4-3.3H0v13.6h5.8c2.5 0 4.7-1.2 4.7-3.9 0-1.7-.8-2.9-2.7-3.8zM2.9 7.4h2.4c.9 0 1.8.3 1.8 1.4 0 1-.7 1.4-1.7 1.4H2.9V7.4zm2.8 8.8H2.9v-3.3h2.8c1.2 0 1.9.5 1.9 1.7 0 1.2-.8 1.6-1.9 1.6zM22.4 8.1h-6.6V6.7h6.6v1.4zm1.6 6.1c0-3-1.7-5.4-4.9-5.4-3.1 0-5.2 2.3-5.2 5.4 0 3.2 2 5.4 5.2 5.4 2.4 0 4.1-1.2 4.8-3.2h-2.5c-.3.8-1.1 1.2-2.1 1.2-1.5 0-2.4-.9-2.5-2.4H24c0-.3 0-.6 0-1zm-6.8-1.3c.2-1.4 1-2.2 2.4-2.2 1.3 0 2.1.8 2.2 2.2h-4.6z" /></svg>;

const IconMedium = ({ className = "" }) =>
<svg viewBox="0 0 24 24" fill="currentColor" className={className}><circle cx="6" cy="12" r="5" /><ellipse cx="16" cy="12" rx="2.5" ry="5" /><ellipse cx="21.5" cy="12" rx=".8" ry="4.4" /></svg>;


/* ---------- Shared: logo, nav, footer ---------- */
function Logo({ onDark = false, onClick }) {
  return (
    <button onClick={onClick} className="flex items-baseline font-display font-extrabold tracking-tight hover:opacity-80 transition">
      <span className={onDark ? "text-[#8A9BA8]" : "text-[#8A9BA8]"}>the</span>
      <span className={onDark ? "text-white" : "text-ink"}>designerd.</span>
    </button>);

}

function TopNav({ route, setRoute, openMenu, logoSize = "sm" }) {
  return (
    <header className="w-full px-6 md:px-10 py-6 flex items-center justify-between">
      <div className={logoSize === "lg" ? "text-2xl md:text-3xl" : "text-lg md:text-xl"}>
        <Logo onClick={() => setRoute({ name: 'home' })} />
      </div>
      <div className="flex items-center gap-2">
        <button onClick={() => setRoute({ name: 'contact' })} className="pill-btn">
          Let's Talk <IconArrowRight className="w-3.5 h-3.5" />
        </button>
        <button onClick={openMenu} className="icon-btn" aria-label="Open menu">
          <IconMenu />
        </button>
      </div>
    </header>);

}

function CTABand({ setRoute }) {
  return (
    <section className="bg-soft py-20 md:py-28 text-center px-6">
      <p className="text-muted text-sm mb-4">Got a problem?</p>
      <h2 className="font-display font-extrabold text-4xl md:text-6xl tracking-tight leading-[1.05]">
        <button onClick={() => setRoute({ name: 'contact' })} className="text-accent hover:text-ink transition italic-ish">Let's Build</button>{' '}
        <span className="text-ink">Impactful</span>
        <br />
        <span className="text-ink">Products</span>
      </h2>
    </section>);

}

function Footer({ setRoute }) {
  const [email, setEmail] = useState("");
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
            ['Contact', 'contact']].
            map(([label, name]) =>
            <button key={name} onClick={() => setRoute({ name })} className="text-left hover:text-[#8A9BA8] transition">
                {label}
              </button>
            )}
          </div>
        </div>

        <div>
          <h3 className="font-display font-bold text-xl md:text-2xl mb-5">Stay connected with me.</h3>
          <form onSubmit={(e) => {e.preventDefault();if (email) {setEmail('');alert('Thanks! I\'ll be in touch.');}}}
          className="relative max-w-md mb-6">
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Send a message"
              className="w-full bg-transparent border border-[#2a2f34] rounded-full py-3 pl-5 pr-14 text-sm placeholder-[#6B7680] focus:border-white" />
            
            <button type="submit" className="absolute right-1.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-[#2a2f34] flex items-center justify-center hover:bg-white hover:text-dark transition">
              <IconArrowOut className="w-4 h-4" />
            </button>
          </form>
          <div className="flex gap-4 text-white/90">
            <a href="#" className="w-9 h-9 flex items-center justify-center hover:text-[#8A9BA8]"><IconLinkedIn className="w-5 h-5" /></a>
            <a href="#" className="w-9 h-9 flex items-center justify-center hover:text-[#8A9BA8]"><IconBehance className="w-5 h-5" /></a>
            <a href="#" className="w-9 h-9 flex items-center justify-center hover:text-[#8A9BA8]"><IconMedium className="w-6 h-6" /></a>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-14 pt-6 border-t border-white/10 text-center text-[#8A9BA8] text-sm">
        ©2026. thedesignerd.
      </div>
    </footer>);

}

/* ---------- Menu overlay ---------- */
function MenuOverlay({ open, close, setRoute }) {
  useEffect(() => {
    document.body.classList.toggle('locked', open);
  }, [open]);
  const items = [
  ['Home', 'home'], ['About Me', 'about'], ['Case Studies', 'case-studies'], ['Insights', 'insights'], ['Contact', 'contact']];

  return (
    <div className={"menu-overlay " + (open ? "open" : "")}>
      <header className="w-full px-6 md:px-10 py-6 flex items-center justify-between">
        <div className="text-2xl md:text-3xl">
          <button onClick={() => {setRoute({ name: 'home' });close();}} className="flex items-baseline font-display font-extrabold">
            <span className="text-[#8A9BA8]">the</span>
            <span className="text-white">designerd.</span>
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => {setRoute({ name: 'contact' });close();}} className="pill-btn dark">
            Let's Talk <IconArrowRight className="w-3.5 h-3.5" />
          </button>
          <button onClick={close} className="icon-btn" style={{ borderColor: 'rgba(255,255,255,.7)', background: 'transparent', color: 'white' }} aria-label="Close menu">
            <IconClose />
          </button>
        </div>
      </header>

      <div className="px-6 md:px-10 pt-6">
        <p className="text-[#8A9BA8] text-sm mb-6">Menu</p>
        <nav>
          {items.map(([label, name], i) =>
          <button
            key={name}
            onClick={() => {setRoute({ name });close();}}
            className="menu-item w-full flex items-center justify-between py-5 border-b border-white/10 text-left"
            style={{ transitionDelay: open ? `${i * 60 + 120}ms` : '0ms' }}>
            
              <span className="font-display font-extrabold text-3xl md:text-5xl tracking-tight">{label}</span>
              <span className="w-11 h-11 rounded-full border border-white/30 flex items-center justify-center">
                <IconArrowOut className="w-4 h-4" />
              </span>
            </button>
          )}
        </nav>
      </div>
    </div>);

}

/* ---------- Data ---------- */
const PROJECTS = [
{ id: 'p1', name: 'Fintech Onboarding Revamp', summary: 'Redesigning a mobile KYC flow that lifted activation by 38%.' },
{ id: 'p2', name: 'Karo Africa Analytics', summary: 'Building a B2B analytics dashboard for African SMEs.' },
{ id: 'p3', name: 'Tweer Marketplace', summary: 'End-to-end redesign of a freelancer marketplace.' },
{ id: 'p4', name: 'Ghana Tourism Board Site', summary: 'Brand and product website promoting in-country travel.' }];


const INSIGHTS = [
{ id: 'i1', topic: 'Designing for ambiguity', summary: 'A framework for making decisions when requirements are soft.' },
{ id: 'i2', topic: 'The portfolio paradox', summary: 'Why most designer portfolios are read wrong — and how to fix yours.' },
{ id: 'i3', topic: 'Systems vs speed', summary: 'When to invest in tokens, and when shipping beats structure.' }];


const MORE_INSIGHTS = [
{ topic: 'Cognitive load in forms', date: 'Mar 12, 2026', summary: 'Tiny rewrites that moved conversion by double digits.' },
{ topic: 'The quiet power of empty states', date: 'Feb 28, 2026', summary: 'How blank canvases shape first impressions.' },
{ topic: 'Designing for West African markets', date: 'Feb 02, 2026', summary: 'Lessons shipping across Ghana, Nigeria, Kenya.' }];


/* ---------- HOME ---------- */
function HomePage({ setRoute }) {
  return (
    <main className="page-enter">
      <section className="px-6 md:px-10 pt-2 pb-16 max-w-[1100px] mx-auto">
        <p className="text-muted text-sm mb-4">Hi, I'm Edem.</p>
        <h1 className="font-display font-extrabold text-5xl md:text-7xl leading-[1.02] tracking-tight max-w-4xl">
          Creating Solutions, One<br />Design at a Time
        </h1>
        <p className="text-muted max-w-xl mt-6 text-[15px] leading-relaxed">A Product Designer focused on clarity, craft, shipping, and translating messy real-world problems into simple, delightful experiences.

        </p>
        <button onClick={() => setRoute({ name: 'about' })} className="pill-btn mt-6">
          Get to Know Me <IconArrowRight className="w-3.5 h-3.5" />
        </button>
      </section>

      {/* Featured Case Studies */}
      <section className="px-6 md:px-10 max-w-[1100px] mx-auto mt-4 mb-28">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display font-extrabold text-3xl md:text-4xl tracking-tight">Featured Case Studies</h2>
          <button onClick={() => setRoute({ name: 'case-studies' })} className="pill-btn">View All</button>
        </div>
        <div className="flex flex-col gap-5 stagger">
          {PROJECTS.slice(0, 3).map((p) =>
          <button key={p.id} onClick={() => setRoute({ name: 'case-detail', id: p.id })}
          className="grid grid-cols-[1fr,1.1fr] md:grid-cols-[1.2fr,1fr] gap-6 md:gap-10 items-center text-left group">
              <div className="placeholder-tile aspect-[16/9] group-hover:opacity-90 transition-all group-hover:-translate-y-0.5" />
              <div>
                <p className="font-display font-bold text-xl md:text-2xl">{p.name}</p>
                <p className="text-muted text-sm mt-1">{p.summary}</p>
                <div className="flex justify-end mt-2">
                  <span className="circle-arrow"><IconArrowOut className="w-4 h-4" /></span>
                </div>
              </div>
            </button>
          )}
        </div>
      </section>

      {/* Mission statement */}
      <section className="px-6 md:px-10 max-w-[1100px] mx-auto my-28 md:my-36">
        <div className="grid md:grid-cols-[1.2fr,1fr] gap-10">
          <div>
            <h2 className="font-display font-extrabold text-4xl md:text-6xl leading-[1.02] tracking-tight">
              Building scalable,<br />user-centered<br />digital products.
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
              UX/UI<br />
              DESIGN SYSTEMS<br />
              GRAPHIC DESIGN<br />
              PRODUCT & WEB DESIGN
            </p>
          </div>
        </div>
      </section>

      {/* Tools marquee */}
      <section className="py-10 border-t border-b border-line" style={{ borderColor: "rgb(255, 255, 255)" }}>
        <p className="text-center text-muted text-sm mb-6">Tools</p>
        <div className="marquee">
          <div className="marquee-track">
            {[...Array(2)].flatMap((_, rep) =>
            ['Atlassian', 'Figma', 'Adobe', 'Microsoft', 'Google', 'Notion', 'Miro', 'Framer'].map((t, i) =>
            <span key={rep + '-' + i} className="font-display font-extrabold text-2xl md:text-3xl text-ink opacity-80 whitespace-nowrap">
                  {t}
                </span>
            )
            )}
          </div>
        </div>
      </section>

      {/* Insights */}
      <section className="px-6 md:px-10 max-w-[1100px] mx-auto mt-24 mb-24">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display font-extrabold text-3xl md:text-4xl tracking-tight">Insights</h2>
          <button onClick={() => setRoute({ name: 'insights' })} className="pill-btn">View All Insights</button>
        </div>
        <div className="grid md:grid-cols-3 gap-6 stagger">
          {INSIGHTS.map((i) =>
          <button key={i.id} onClick={() => setRoute({ name: 'insights' })} className="text-left group">
              <div className="placeholder-tile aspect-[4/5] mb-4 group-hover:-translate-y-0.5 transition" />
              <p className="font-display font-bold text-lg">{i.topic}</p>
              <p className="text-muted text-sm mt-1">{i.summary}</p>
            </button>
          )}
        </div>
      </section>

      <CTABand setRoute={setRoute} />
      <Footer setRoute={setRoute} />
    </main>);

}

/* ---------- ABOUT ---------- */
function AboutPage({ setRoute }) {
  const exp = [
  { role: 'Product Designer', org: 'Anel Tech · Full-time', date: 'Oct 2025 – Present' },
  { role: 'Product/UX Designer', org: 'Karo Africa Analytics · Contract', date: 'Aug 2024 – Dec 2025' },
  { role: 'Lead Graphic Designer', org: 'Tweer Technologies · Freelance', date: 'June 2023 – Feb 2025' }];

  const certs = [
  { name: 'Google Project Management', org: 'Google' },
  { name: 'AWS Certified Cloud Practitioner', org: 'Amazon Web Services' },
  { name: 'Product Management Essentials', org: 'University of Maryland at College Park' },
  { name: 'Foundations of User Experience (UX) Design', org: 'Google' }];

  return (
    <main className="page-enter">
      <section className="px-6 md:px-10 max-w-[1100px] mx-auto pt-2 pb-16">
        <h1 className="font-display font-extrabold text-5xl md:text-7xl leading-[1.02] tracking-tight">
          Building scalable, user-<br />centered digital<br />products.
        </h1>
        <p className="text-muted max-w-xl mt-6 text-[15px] leading-relaxed">
          I work at the intersection of design, technology, and strategy, transforming complex ideas into intuitive products that deliver measurable impact.
        </p>
      </section>

      {/* Experience */}
      <section className="px-6 md:px-10 max-w-[1100px] mx-auto mb-20">
        <h2 className="font-display font-extrabold text-2xl md:text-3xl mb-8">Experience</h2>
        <div className="divide-y divide-line">
          {exp.map((e, i) =>
          <div key={i} className="grid md:grid-cols-[1fr,auto] gap-4 py-6">
              <div>
                <p className="font-display font-bold text-lg">{e.role}</p>
                <p className="text-muted text-sm">{e.org}</p>
              </div>
              <p className="text-muted text-sm self-center md:self-start md:pt-1">{e.date}</p>
            </div>
          )}
        </div>
      </section>

      {/* Workflow */}
      <section className="px-6 md:px-10 max-w-[1100px] mx-auto mb-20">
        <h2 className="font-display font-extrabold text-2xl md:text-3xl mb-8">WorkFlow</h2>
        <div className="flex flex-wrap items-center gap-8">
          {['Understand', 'Explore', 'Materialize'].map((s) =>
          <div key={s} className="flex items-center gap-3">
              <span className="workflow-dot" />
              <span className="font-display font-semibold text-lg">{s}</span>
            </div>
          )}
        </div>
      </section>

      {/* Certifications */}
      <section className="px-6 md:px-10 max-w-[1100px] mx-auto mb-20">
        <h2 className="font-display font-extrabold text-2xl md:text-3xl mb-8">Certifications</h2>
        <div className="divide-y divide-line">
          {certs.map((c, i) =>
          <div key={i} className="flex items-center justify-between py-5">
              <div>
                <p className="font-display font-bold">{c.name}</p>
                <p className="text-muted text-sm">{c.org}</p>
              </div>
              <a href="#" className="circle-arrow"><IconArrowOut className="w-4 h-4" /></a>
            </div>
          )}
        </div>
      </section>

      {/* Tools & Skills */}
      <section className="px-6 md:px-10 max-w-[1100px] mx-auto mb-24">
        <h2 className="font-display font-extrabold text-2xl md:text-3xl mb-8">Tools & Skills</h2>
        <div className="flex flex-wrap items-center gap-x-10 gap-y-6 mb-10">
          {['Atlassian', 'Figma', 'Adobe', 'Microsoft', 'Google'].map((t) =>
          <span key={t} className="font-display font-extrabold text-2xl md:text-3xl text-ink/90">{t}</span>
          )}
        </div>
        <div className="grid md:grid-cols-3 gap-y-2 gap-x-10 text-[15px]">
          <div className="space-y-2">
            <p>Communication</p><p>User Research</p><p>Project Management</p>
          </div>
          <div className="space-y-2">
            <p>Usability Testing</p><p>Prototyping</p><p>Brand Identity Design</p>
          </div>
          <div className="space-y-2">
            <p>Prompt Engineering</p>
          </div>
        </div>
      </section>

      <CTABand setRoute={setRoute} />
      <Footer setRoute={setRoute} />
    </main>);

}

/* ---------- CASE STUDIES INDEX ---------- */
function CaseStudiesPage({ setRoute }) {
  return (
    <main className="page-enter">
      <section className="px-6 md:px-10 max-w-[1100px] mx-auto pt-2 pb-10">
        <p className="text-muted text-sm mb-4">Case Studies</p>
        <h1 className="font-display font-extrabold text-5xl md:text-7xl leading-[1.02] tracking-tight">
          Creating Solutions, One<br />Design at a Time
        </h1>
      </section>

      <section className="px-6 md:px-10 max-w-[1100px] mx-auto pb-20 stagger">
        {PROJECTS.map((p) =>
        <button key={p.id} onClick={() => setRoute({ name: 'case-detail', id: p.id })}
        className="block w-full text-left mb-12 group">
            <div className="placeholder-tile aspect-[16/10] group-hover:-translate-y-0.5 transition-all" />
            <div className="flex items-start justify-between mt-4">
              <div>
                <p className="font-display font-bold text-xl">{p.name}</p>
                <p className="text-muted text-sm mt-1">{p.summary}</p>
              </div>
              <span className="circle-arrow"><IconArrowOut className="w-4 h-4" /></span>
            </div>
          </button>
        )}
      </section>

      <CTABand setRoute={setRoute} />
      <Footer setRoute={setRoute} />
    </main>);

}

/* ---------- CASE STUDY DETAIL ---------- */
function CaseDetailPage({ setRoute, id }) {
  const project = PROJECTS.find((p) => p.id === id) || PROJECTS[0];
  const next = PROJECTS.filter((p) => p.id !== project.id).slice(0, 2);
  return (
    <main className="page-enter">
      <section className="px-6 md:px-10 max-w-[1100px] mx-auto pt-2 pb-8">
        <h1 className="font-display font-extrabold text-5xl md:text-7xl leading-[1.02] tracking-tight mb-8">
          {project.name}
        </h1>
        <div className="placeholder-tile aspect-[16/9]" />
      </section>

      <section className="px-6 md:px-10 max-w-[1100px] mx-auto pt-10 pb-6 grid md:grid-cols-[240px,1fr] gap-10">
        <div>
          <h3 className="font-display font-extrabold text-lg">About this Project</h3>
        </div>
        <p className="text-[15px] leading-relaxed max-w-2xl">
          A short overview of the project's context, goals, and the role I played. Replace this with a proper brief.
        </p>
      </section>

      <section className="px-6 md:px-10 max-w-[1100px] mx-auto py-6 grid md:grid-cols-[240px,1fr] gap-10">
        <div>
          <h3 className="font-display font-extrabold text-lg">Challenge</h3>
        </div>
        <p className="text-[15px] leading-relaxed max-w-2xl">
          The core problem to solve, written from the user's perspective — what was in their way?
        </p>
      </section>

      <section className="px-6 md:px-10 max-w-[1100px] mx-auto py-6">
        <div className="grid md:grid-cols-[240px,1fr] gap-10 mb-8">
          <h3 className="font-display font-extrabold text-lg">Results</h3>
          <p className="text-[15px] leading-relaxed max-w-2xl">
            What shipped, and how we measured impact.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          <div className="placeholder-tile aspect-[4/3]" />
          <div className="placeholder-tile aspect-[4/3]" />
          <div className="placeholder-tile aspect-[16/7] md:col-span-2" />
        </div>
      </section>

      <section className="px-6 md:px-10 max-w-[1100px] mx-auto pt-16 pb-20">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display font-extrabold text-2xl md:text-3xl">What's next?</h2>
          <button onClick={() => setRoute({ name: 'case-studies' })} className="pill-btn">View All Case Studies</button>
        </div>
        <div className="grid md:grid-cols-2 gap-5 stagger">
          {next.map((p) =>
          <button key={p.id} onClick={() => setRoute({ name: 'case-detail', id: p.id })} className="text-left group">
              <div className="placeholder-tile aspect-[4/3] group-hover:-translate-y-0.5 transition" />
              <div className="flex items-start justify-between mt-3">
                <div>
                  <p className="font-display font-bold">{p.name}</p>
                  <p className="text-muted text-sm">{p.summary}</p>
                </div>
                <span className="circle-arrow"><IconArrowOut className="w-4 h-4" /></span>
              </div>
            </button>
          )}
        </div>
      </section>

      <CTABand setRoute={setRoute} />
      <Footer setRoute={setRoute} />
    </main>);

}

/* ---------- INSIGHTS ---------- */
function InsightsPage({ setRoute }) {
  return (
    <main className="page-enter">
      <section className="px-6 md:px-10 max-w-[1100px] mx-auto pt-2 pb-14">
        <p className="text-muted text-sm mb-4">Insights</p>
        <h1 className="font-display font-extrabold text-5xl md:text-6xl leading-[1.04] tracking-tight">
          Thoughts on design,<br />product thinking, and<br />ideas worth sharing.
        </h1>
      </section>

      <section className="px-6 md:px-10 max-w-[1100px] mx-auto mb-16">
        <h2 className="font-display font-extrabold text-2xl md:text-3xl mb-6">Featured</h2>
        <button className="grid grid-cols-[1fr,1fr] gap-8 md:gap-10 items-start w-full text-left group">
          <div className="placeholder-tile aspect-[4/3] group-hover:-translate-y-0.5 transition" />
          <div>
            <p className="font-display font-bold text-xl">Topic</p>
            <p className="text-muted text-sm mt-1">Summary of the featured insight — a short abstract on what the piece covers.</p>
            <div className="flex justify-end mt-6">
              <span className="circle-arrow"><IconArrowOut className="w-4 h-4" /></span>
            </div>
          </div>
        </button>
      </section>

      <section className="px-6 md:px-10 max-w-[1100px] mx-auto mb-20">
        <h2 className="font-display font-extrabold text-2xl md:text-3xl mb-6">Latest</h2>
        <div className="grid md:grid-cols-3 gap-6 stagger">
          {INSIGHTS.map((i) =>
          <button key={i.id} className="text-left group">
              <div className="placeholder-tile aspect-[4/5] mb-4 group-hover:-translate-y-0.5 transition" />
              <p className="font-display font-bold text-lg">{i.topic}</p>
              <p className="text-muted text-sm mt-1">{i.summary}</p>
            </button>
          )}
        </div>
      </section>

      <section className="px-6 md:px-10 max-w-[1100px] mx-auto mb-24">
        <h2 className="font-display font-extrabold text-2xl md:text-3xl mb-6">More like this?</h2>
        <div className="divide-y divide-line">
          {MORE_INSIGHTS.map((m, i) =>
          <button key={i} className="w-full grid md:grid-cols-[220px,1fr] gap-4 py-5 text-left hover:pl-2 transition-all">
              <div>
                <p className="font-display font-bold">{m.topic}</p>
                <p className="text-muted text-sm">{m.date}</p>
              </div>
              <p className="text-muted text-sm self-center">{m.summary}</p>
            </button>
          )}
        </div>
      </section>

      <Footer setRoute={setRoute} />
    </main>);

}

/* ---------- CONTACT ---------- */
function ContactPage({ setRoute }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Please add your name.';
    if (!form.email.trim()) e.email = 'Email is required.';else
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'That email looks off.';
    if (!form.message.trim()) e.message = 'Tell me what you\'re thinking.';
    return e;
  };

  const submit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length === 0) {
      setSent(true);
      setTimeout(() => {setSent(false);setForm({ name: '', email: '', message: '' });}, 3500);
    }
  };

  return (
    <main className="page-enter">
      <section className="px-6 md:px-10 max-w-[1100px] mx-auto pt-10 pb-24 text-center">
        <p className="text-muted text-sm mb-6">Contact</p>
        <h1 className="font-display font-extrabold text-5xl md:text-7xl leading-[1.02] tracking-tight">
          Got something in mind?<br />Let's chat.
        </h1>

        <form onSubmit={submit} className="mt-16 max-w-xl mx-auto text-left">
          <div className="mb-5">
            <label className="block font-display font-bold text-sm mb-2">Name</label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Send a message"
              className={"w-full rounded-full border px-5 py-3 text-[15px] placeholder-muted " + (errors.name ? "border-red-400" : "border-[#C6CACD]")} />
            
            {errors.name && <p className="text-red-500 text-xs mt-1 pl-4">{errors.name}</p>}
          </div>
          <div className="mb-5">
            <label className="block font-display font-bold text-sm mb-2">Email</label>
            <input
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="yourname@company.com"
              className={"w-full rounded-full border px-5 py-3 text-[15px] placeholder-muted " + (errors.email ? "border-red-400" : "border-[#C6CACD]")} />
            
            {errors.email && <p className="text-red-500 text-xs mt-1 pl-4">{errors.email}</p>}
          </div>
          <div className="mb-6">
            <label className="block font-display font-bold text-sm mb-2">Message</label>
            <textarea
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Enter message here..."
              rows={5}
              className={"w-full rounded-3xl border px-5 py-3 text-[15px] placeholder-muted resize-none " + (errors.message ? "border-red-400" : "border-[#C6CACD]")} />
            
            {errors.message && <p className="text-red-500 text-xs mt-1 pl-4">{errors.message}</p>}
          </div>
          <div className="flex justify-end">
            <button type="submit" className="pill-btn">
              {sent ? 'Sent ✓' : <>Submit <IconArrowRight className="w-3.5 h-3.5" /></>}
            </button>
          </div>
        </form>
      </section>

      <Footer setRoute={setRoute} />
    </main>);

}

/* ---------- Root ---------- */
function App() {
  const [route, setRouteRaw] = useState(() => {
    try {return JSON.parse(localStorage.getItem('td_route')) || { name: 'home' };}
    catch {return { name: 'home' };}
  });
  const [menuOpen, setMenuOpen] = useState(false);

  const setRoute = (r) => {
    setRouteRaw(r);
    localStorage.setItem('td_route', JSON.stringify(r));
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  useEffect(() => {
    document.title = `thedesignerd. — ${{
      home: 'Home', about: 'About Me', 'case-studies': 'Case Studies', 'case-detail': 'Case Study', insights: 'Insights', contact: 'Contact'
    }[route.name] || 'Portfolio'}`;
  }, [route]);

  const pageProps = { setRoute };

  return (
    <div data-screen-label={`${route.name}`}>
      <TopNav route={route} setRoute={setRoute} openMenu={() => setMenuOpen(true)} />
      {route.name === 'home' && <HomePage {...pageProps} />}
      {route.name === 'about' && <AboutPage {...pageProps} />}
      {route.name === 'case-studies' && <CaseStudiesPage {...pageProps} />}
      {route.name === 'case-detail' && <CaseDetailPage {...pageProps} id={route.id} />}
      {route.name === 'insights' && <InsightsPage {...pageProps} />}
      {route.name === 'contact' && <ContactPage {...pageProps} />}

      <MenuOverlay open={menuOpen} close={() => setMenuOpen(false)} setRoute={setRoute} />
    </div>);

}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);