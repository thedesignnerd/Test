import { useState } from 'react';
import Footer from '../components/Footer.jsx';
import { IconArrowRight } from '../components/Icons.jsx';

export default function ContactPage({ setRoute }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Please add your name.';
    if (!form.email.trim()) e.email = 'Email is required.';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'That email looks off.';
    if (!form.message.trim()) e.message = "Tell me what you're thinking.";
    return e;
  };

  const submit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length === 0) {
      setSent(true);
      setTimeout(() => {
        setSent(false);
        setForm({ name: '', email: '', message: '' });
      }, 3500);
    }
  };

  return (
    <main className="page-enter">
      <section className="px-6 md:px-10 max-w-[1100px] mx-auto pt-10 pb-24 text-center">
        <p className="text-muted text-sm mb-6">Contact</p>
        <h1 className="font-display font-extrabold text-5xl md:text-7xl leading-[1.02] tracking-tight">
          Got something in mind?
          <br />
          Let's chat.
        </h1>

        <form onSubmit={submit} className="mt-16 max-w-xl mx-auto text-left">
          <div className="mb-5">
            <label className="block font-display font-bold text-sm mb-2">Name</label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Send a message"
              className={'w-full rounded-full border px-5 py-3 text-[15px] placeholder-muted ' + (errors.name ? 'border-red-400' : 'border-[#C6CACD]')}
            />
            {errors.name && <p className="text-red-500 text-xs mt-1 pl-4">{errors.name}</p>}
          </div>
          <div className="mb-5">
            <label className="block font-display font-bold text-sm mb-2">Email</label>
            <input
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="yourname@company.com"
              className={'w-full rounded-full border px-5 py-3 text-[15px] placeholder-muted ' + (errors.email ? 'border-red-400' : 'border-[#C6CACD]')}
            />
            {errors.email && <p className="text-red-500 text-xs mt-1 pl-4">{errors.email}</p>}
          </div>
          <div className="mb-6">
            <label className="block font-display font-bold text-sm mb-2">Message</label>
            <textarea
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Enter message here..."
              rows={5}
              className={'w-full rounded-3xl border px-5 py-3 text-[15px] placeholder-muted resize-none ' + (errors.message ? 'border-red-400' : 'border-[#C6CACD]')}
            />
            {errors.message && <p className="text-red-500 text-xs mt-1 pl-4">{errors.message}</p>}
          </div>
          <div className="flex justify-end">
            <button type="submit" className="pill-btn">
              {sent ? 'Sent ✓' : (
                <>
                  Submit <IconArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>
        </form>
      </section>

      <Footer setRoute={setRoute} />
    </main>
  );
}
