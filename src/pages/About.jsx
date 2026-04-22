import CTABand from '../components/CTABand.jsx';
import Footer from '../components/Footer.jsx';
import { IconArrowOut } from '../components/Icons.jsx';

const exp = [
  { role: 'Product Designer', org: 'Anel Tech · Full-time', date: 'Oct 2025 – Present' },
  { role: 'Product/UX Designer', org: 'Karo Africa Analytics · Contract', date: 'Aug 2024 – Dec 2025' },
  { role: 'Lead Graphic Designer', org: 'Tweer Technologies · Freelance', date: 'June 2023 – Feb 2025' },
];

const certs = [
  { name: 'Google Project Management', org: 'Google' },
  { name: 'AWS Certified Cloud Practitioner', org: 'Amazon Web Services' },
  { name: 'Product Management Essentials', org: 'University of Maryland at College Park' },
  { name: 'Foundations of User Experience (UX) Design', org: 'Google' },
];

export default function AboutPage({ setRoute }) {
  return (
    <main className="page-enter">
      <section className="px-6 md:px-10 max-w-[1100px] mx-auto pt-2 pb-16">
        <h1 className="font-display font-extrabold text-5xl md:text-7xl leading-[1.02] tracking-tight">
          Building scalable, user-
          <br />
          centered digital
          <br />
          products.
        </h1>
        <p className="text-muted max-w-xl mt-6 text-[15px] leading-relaxed">
          I work at the intersection of design, technology, and strategy, transforming complex ideas into intuitive products that deliver measurable impact.
        </p>
      </section>

      <section className="px-6 md:px-10 max-w-[1100px] mx-auto mb-20">
        <h2 className="font-display font-extrabold text-2xl md:text-3xl mb-8">Experience</h2>
        <div className="divide-y divide-line">
          {exp.map((e, i) => (
            <div key={i} className="grid md:grid-cols-[1fr,auto] gap-4 py-6">
              <div>
                <p className="font-display font-bold text-lg">{e.role}</p>
                <p className="text-muted text-sm">{e.org}</p>
              </div>
              <p className="text-muted text-sm self-center md:self-start md:pt-1">{e.date}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 md:px-10 max-w-[1100px] mx-auto mb-20">
        <h2 className="font-display font-extrabold text-2xl md:text-3xl mb-8">WorkFlow</h2>
        <div className="flex flex-wrap items-center gap-8">
          {['Understand', 'Explore', 'Materialize'].map((s) => (
            <div key={s} className="flex items-center gap-3">
              <span className="workflow-dot" />
              <span className="font-display font-semibold text-lg">{s}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 md:px-10 max-w-[1100px] mx-auto mb-20">
        <h2 className="font-display font-extrabold text-2xl md:text-3xl mb-8">Certifications</h2>
        <div className="divide-y divide-line">
          {certs.map((c, i) => (
            <div key={i} className="flex items-center justify-between py-5">
              <div>
                <p className="font-display font-bold">{c.name}</p>
                <p className="text-muted text-sm">{c.org}</p>
              </div>
              <a href="#" className="circle-arrow">
                <IconArrowOut className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 md:px-10 max-w-[1100px] mx-auto mb-24">
        <h2 className="font-display font-extrabold text-2xl md:text-3xl mb-8">Tools & Skills</h2>
        <div className="flex flex-wrap items-center gap-x-10 gap-y-6 mb-10">
          {['Atlassian', 'Figma', 'Adobe', 'Microsoft', 'Google'].map((t) => (
            <span key={t} className="font-display font-extrabold text-2xl md:text-3xl text-ink/90">
              {t}
            </span>
          ))}
        </div>
        <div className="grid md:grid-cols-3 gap-y-2 gap-x-10 text-[15px]">
          <div className="space-y-2">
            <p>Communication</p>
            <p>User Research</p>
            <p>Project Management</p>
          </div>
          <div className="space-y-2">
            <p>Usability Testing</p>
            <p>Prototyping</p>
            <p>Brand Identity Design</p>
          </div>
          <div className="space-y-2">
            <p>Prompt Engineering</p>
          </div>
        </div>
      </section>

      <CTABand setRoute={setRoute} />
      <Footer setRoute={setRoute} />
    </main>
  );
}
