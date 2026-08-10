import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Code2,
  LayoutGrid,
  MessageSquare,
  Send,
  Sparkles,
  Smartphone,
  Terminal,
  X,
} from 'lucide-react';
import {
  contactMethods,
  education,
  marqueeItems,
  navLinks,
  projects,
  skillRows,
  terminalLines,
} from './data';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formErrors, setFormErrors] = useState({});
  const [formStatus, setFormStatus] = useState('');
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [cursorType, setCursorType] = useState('default');

  useEffect(() => {
    const supportsFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!supportsFinePointer) return;

    const moveCursor = (event) => {
      setCursorPos({ x: event.clientX, y: event.clientY });
    };

    const highlightElements = document.querySelectorAll('a, button');
    const enterCursor = () => setCursorType('hover');
    const leaveCursor = () => setCursorType('default');

    window.addEventListener('mousemove', moveCursor);
    highlightElements.forEach((element) => {
      element.addEventListener('mouseenter', enterCursor);
      element.addEventListener('mouseleave', leaveCursor);
    });

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      highlightElements.forEach((element) => {
        element.removeEventListener('mouseenter', enterCursor);
        element.removeEventListener('mouseleave', leaveCursor);
      });
    };
  }, []);

  const handleToggle = () => setMenuOpen((current) => !current);

  const handleChange = (event) => {
    setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));
    setFormErrors((current) => ({ ...current, [event.target.name]: '' }));
    setFormStatus('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const errors = {};

    if (!formData.name.trim()) errors.name = 'Iltimos, ismingizni kiriting.';
    if (!formData.email.trim() || !/^\S+@\S+\.\S+$/.test(formData.email)) errors.email = 'Iltimos, haqiqiy email kiriting.';
    if (!formData.message.trim()) errors.message = 'Iltimos, xabaringizni kiriting.';

    if (Object.keys(errors).length) {
      setFormErrors(errors);
      setFormStatus('');
      return;
    }

    setFormData({ name: '', email: '', message: '' });
    setFormErrors({});
    setFormStatus('Xabaringiz qabul qilindi. Tez orada javob beraman.');
  };

  const renderedSkills = useMemo(
    () =>
      skillRows.map((skill) => {
        const Icon = skill.icon || Code2;
        return (
          <button
            key={skill.order}
            type="button"
            className="group flex w-full flex-col items-start gap-4 rounded-[28px] border border-white/10 bg-black/40 px-8 py-8 text-left transition duration-300 hover:-translate-y-1 hover:border-glow/40 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-glow/20"
          >
            <div className="flex items-center gap-5">
              <span className="text-sm uppercase tracking-[0.35em] text-muted">{skill.order}</span>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-glow/10 text-glow transition group-hover:bg-glow/20">
                <Icon className="h-5 w-5" />
              </div>
            </div>
            <div className="space-y-3">
              <h3 className="text-2xl font-semibold text-white">{skill.title}</h3>
              <p className="max-w-xl text-sm leading-7 text-muted transition-opacity duration-300 group-hover:text-white/80">{skill.description}</p>
            </div>
          </button>
        );
      }),
    []
  );

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-black/30 backdrop-blur-2xl transition duration-500">
        <div className="container mx-auto flex items-center justify-between gap-6 px-4 py-4">
          <a className="text-xs uppercase tracking-[0.4em] text-white/90" href="#home">
            MIRODIL.
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((item) => (
              <a key={item.href} href={item.href} className="text-sm uppercase tracking-[0.28em] text-white/60 transition hover:text-white">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <span className="h-3 w-3 rounded-full bg-glow shadow-glow/40" />
            <span className="text-xs uppercase tracking-[0.35em] text-glow">AVAILABLE</span>
          </div>

          <button
            className="md:hidden"
            onClick={handleToggle}
            aria-label="Menyu ochish"
            aria-expanded={menuOpen}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:border-glow/40">
              {menuOpen ? <X className="h-5 w-5" /> : <span className="h-0.5 w-5 rounded-full bg-white" />}
            </div>
          </button>
        </div>
        <div className={`absolute inset-x-4 top-full z-40 rounded-3xl border border-white/10 bg-black/95 p-6 shadow-panel transition-all duration-300 md:hidden ${menuOpen ? 'opacity-100 visible translate-y-3' : 'opacity-0 invisible -translate-y-4'}`}>
          <div className="flex flex-col gap-5">
            {navLinks.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="text-base uppercase tracking-[0.28em] text-white/80 transition hover:text-glow">
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </header>

      <main className="overflow-hidden">
        <section id="home" className="relative min-h-screen px-4 pt-28">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(0,255,135,0.2),_transparent_22%),radial-gradient(circle_at_bottom_right,_rgba(0,201,107,0.12),_transparent_20%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.12),transparent_30%),linear-gradient(90deg,rgba(255,255,255,0.04),transparent_20%)]" />
          <div className="container mx-auto flex min-h-[calc(100vh-7rem)] items-center px-4">
            <div className="relative max-w-5xl overflow-hidden rounded-[42px] border border-white/10 bg-[#080808]/80 p-10 shadow-panel backdrop-blur-xl">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(0,255,135,0.08),transparent_35%)]" />
              <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#063D2A]/10 blur-3xl" />
              <div className="relative z-10 grid gap-12 lg:grid-cols-[0.8fr_0.95fr]">
                <div className="space-y-8 py-10">
                  <p className="text-xs uppercase tracking-[0.45em] text-white/50">DIGITAL DEVELOPER · TASHKENT</p>
                  <div className="space-y-4">
                    <h1 className="text-[clamp(4rem,9vw,8rem)] leading-none tracking-[-0.06em] text-white">MIRODIL</h1>
                    <h1 className="text-[clamp(4rem,9vw,8rem)] leading-none tracking-[-0.06em] text-white">MIRAHMEDOV</h1>
                  </div>
                  <div className="space-y-4">
                    <p className="text-xl uppercase tracking-[0.35em] text-white/80">Developer / Telegram Bot Creator</p>
                    <p className="max-w-2xl text-base leading-8 text-white/60">Building digital experiences while learning, experimenting and creating.</p>
                  </div>
                  <div className="flex flex-wrap gap-4 pt-2">
                    <a href="#about" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm uppercase tracking-[0.3em] text-white/90 transition hover:border-glow/40 hover:text-glow">
                      EXPLORE <ArrowRight className="h-4 w-4" />
                    </a>
                    <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-transparent px-5 py-3 text-sm uppercase tracking-[0.3em] text-white/70 transition hover:border-glow/40 hover:text-glow">
                      CONTACT <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                <div className="relative flex items-center justify-center rounded-[32px] border border-white/10 bg-black/50 p-8 shadow-glow/10">
                  <div className="absolute inset-0 rounded-[32px] bg-[radial-gradient(circle_at_top_right,_rgba(0,255,135,0.08),transparent_32%),radial-gradient(circle_at_bottom_left,_rgba(0,255,135,0.05),transparent_36%)]" />
                  <div className="relative flex h-full w-full flex-col justify-between gap-6 rounded-[28px] border border-white/10 bg-[#0b0b0b]/90 p-8 backdrop-blur-2xl">
                    <div className="space-y-3">
                      <p className="text-xs uppercase tracking-[0.35em] text-white/40">TERMINAL</p>
                      <div className="space-y-3 text-base font-medium leading-7 text-white/80">
                        {terminalLines.map((item) => (
                          <div key={item.label} className="flex items-center gap-3">
                            <span className="font-mono text-glow">{item.label}</span>
                            <span className="opacity-90">{item.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="rounded-3xl border border-white/10 bg-black/60 p-4 text-sm text-white/70">
                      <p className="font-mono text-glow">$</p>
                      <p className="mt-3 text-sm tracking-[0.06em] text-white/60">Typographic rhythm, premium spacing, and subtle motion compose the digital sculpture.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="container mx-auto px-4 py-24">
          <div className="grid gap-16 lg:grid-cols-[0.4fr_0.6fr]">
            <div className="space-y-6">
              <p className="text-sm uppercase tracking-[0.35em] text-glow">01 — ABOUT</p>
              <div className="space-y-4">
                <p className="text-[clamp(3rem,7vw,5rem)] leading-[0.95] tracking-[-0.05em] text-white">I BUILD.<br />I LEARN.<br />I CREATE.</p>
                <p className="max-w-xl text-base leading-8 text-white/60">Men Mirodil Mirahmedov. Dasturlashga qiziqaman va Telegram botlar yaratish bilan shug‘ullanaman. Hozirda HTML va CSS bo‘yicha bilimlarimni rivojlantiryapman. Yangi texnologiyalarni o‘rganish va amaliy loyihalar yaratishga qiziqaman.</p>
              </div>
            </div>

            <div className="grid gap-6">
              <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#080808]/90 p-10 shadow-panel">
                <div className="absolute inset-x-0 top-0 h-16 bg-[linear-gradient(180deg,_rgba(0,255,135,0.14),transparent)]" />
                <div className="grid gap-6">
                  <div className="grid gap-3">
                    <p className="text-sm uppercase tracking-[0.35em] text-white/40">Personal profile</p>
                    <div className="flex items-start gap-8">
                      <div className="text-[clamp(4rem,10vw,6rem)] font-semibold tracking-[-0.08em] text-white/90">MM</div>
                      <div className="space-y-3">
                        <p className="text-2xl font-semibold text-white">Mirodil Mirahmedov</p>
                        <p className="text-sm uppercase tracking-[0.35em] text-white/60">Developer</p>
                        <p className="text-sm uppercase tracking-[0.35em] text-white/60">Telegram Bot Creator</p>
                      </div>
                    </div>
                  </div>
                  <div className="h-[110px] w-0.5 bg-glow/30" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="bg-[#080808] px-4 py-24">
          <div className="container mx-auto">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm uppercase tracking-[0.35em] text-glow">02 — EXPERTISE</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white">WHAT I WORK WITH</h2>
            </div>
            <div className="mt-14 space-y-5">{renderedSkills}</div>
          </div>
        </section>

        <section className="relative overflow-hidden px-4 py-16">
          <div className="absolute inset-0 opacity-10 bg-[linear-gradient(90deg,transparent_15%,rgba(255,255,255,0.04),transparent_85%)]" />
          <div className="container mx-auto overflow-hidden rounded-[32px] border border-white/10 bg-black/70 px-8 py-6 backdrop-blur-xl">
            <div className="flex items-center justify-between gap-6 overflow-hidden whitespace-nowrap text-sm uppercase tracking-[0.35em] text-white/40">
              <div className="animate-marquee flex gap-8">
                {marqueeItems.map((item, index) => (
                  <span key={`${item}-${index}`} className={index % 2 === 0 ? 'text-glow' : ''}>
                    {item} ✦
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="portfolio" className="container mx-auto px-4 py-24">
          <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
            <div className="space-y-6">
              <p className="text-sm uppercase tracking-[0.35em] text-glow">03 — PROJECTS</p>
              <h2 className="text-4xl font-semibold tracking-tight text-white">LOYIHALARIM</h2>
              <p className="max-w-xl text-base leading-8 text-white/60">Quyida mening amaliy loyihalarimdan biri bor. U Vercel platformasida jonli holda mavjud.</p>
            </div>
            <div className="grid gap-6">
              {projects.map((project) => (
                <a
                  key={project.title}
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="group block rounded-[28px] border border-white/10 bg-black/60 p-8 transition duration-300 hover:border-glow/40 hover:bg-white/5"
                >
                  <div className="flex items-start justify-between gap-6">
                    <div className="space-y-4">
                      <p className="text-sm uppercase tracking-[0.35em] text-white/40">{project.label}</p>
                      <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
                      <p className="max-w-xl text-sm leading-7 text-white/60">{project.description}</p>
                    </div>
                    <ArrowRight className="mt-1 h-5 w-5 text-glow transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {project.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.3em] text-white/50">
                        {tag}
                      </span>
                    ))}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="bg-[#080808] px-4 py-24">
          <div className="container mx-auto">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm uppercase tracking-[0.35em] text-glow">04 — EDUCATION</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white">EDUCATION</h2>
            </div>
            <div className="mt-14 space-y-8">
              {education.map((item) => (
                <div key={item.step} className="relative overflow-hidden rounded-[28px] border border-white/10 bg-black/60 p-8 shadow-panel">
                  <div className="absolute left-8 top-8 h-10 w-10 rounded-full border border-glow/30 bg-glow/10" />
                  <div className="ml-16 space-y-3">
                    <p className="text-sm uppercase tracking-[0.35em] text-white/40">{item.step}</p>
                    <h3 className="text-2xl font-semibold text-white">{item.title}</h3>
                    <p className="text-sm uppercase tracking-[0.28em] text-glow">{item.subtitle}</p>
                    <p className="text-base leading-7 text-white/60">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="container mx-auto px-4 py-24">
          <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="space-y-6">
              <p className="text-sm uppercase tracking-[0.35em] text-glow">05 — EXPERIENCE</p>
              <div className="space-y-3">
                <p className="text-[clamp(3rem,7vw,4rem)] leading-[0.95] tracking-[-0.05em] text-white">THE JOURNEY<br />HAS JUST<br />BEGUN.</p>
                <p className="max-w-xl text-base leading-8 text-white/60">Professional faoliyatimni endi boshlayapman. Hozirda dasturlash bo‘yicha bilimlarimni rivojlantirib, amaliy loyihalar yaratishga tayyorlanyapman.</p>
              </div>
            </div>
            <div className="rounded-[32px] border border-white/10 bg-[#080808]/90 p-10 shadow-panel">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-glow">
                  <Terminal className="h-4 w-4" /> STATUS — LEARNING / BUILDING
                </div>
                <p className="text-sm leading-8 text-white/60">Hozirgi davrda amaliy bilimlarni mustahkamlash va yangi loyihalar orqali professional yo‘nalishda o‘sish ustida ishlayapman.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="relative overflow-hidden bg-gradient-to-br from-[#030303] via-[#050505] to-[#06110c] px-4 py-24">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(0,255,135,0.1),transparent_20%)]" />
          <div className="container mx-auto relative">
            <div className="grid gap-12 lg:grid-cols-[0.45fr_0.55fr]">
              <div className="space-y-6">
                <p className="text-sm uppercase tracking-[0.35em] text-glow">06 — CONTACT</p>
                <p className="text-[clamp(4rem,8vw,5rem)] leading-[0.95] tracking-[-0.05em] text-white">LET'S<br />CREATE.</p>
              </div>
              <div className="grid gap-6">
                {contactMethods.map((item) => {
                  const Icon = item.icon || Smartphone;
                  return (
                    <a key={item.title} href={item.href} target="_blank" rel="noreferrer" className="group rounded-[28px] border border-white/10 bg-black/60 p-8 text-left transition duration-300 hover:border-glow/40 hover:bg-white/5">
                      <div className="flex items-center gap-4">
                        <div className="inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-glow/10 text-glow transition group-hover:bg-glow/20">
                          <Icon className="h-6 w-6" />
                        </div>
                        <div>
                          <p className="text-xs uppercase tracking-[0.35em] text-white/40">{item.title}</p>
                          <p className="mt-2 text-xl font-semibold text-white">{item.label}</p>
                        </div>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="container mx-auto mt-16 rounded-[32px] border border-white/10 bg-black/70 p-10 shadow-panel">
            <form className="grid gap-6" onSubmit={handleSubmit} noValidate>
              <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
                <label className="group text-sm uppercase tracking-[0.28em] text-white/60">
                  YOUR NAME
                  <input
                    className="mt-3 w-full border-b border-white/10 bg-transparent py-3 text-white outline-none transition focus:border-glow focus:text-white"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Ismingizni kiriting"
                    aria-invalid={Boolean(formErrors.name)}
                    required
                  />
                  {formErrors.name && <span className="mt-2 block text-sm text-[#ff6e6e]">{formErrors.name}</span>}
                </label>
                <label className="group text-sm uppercase tracking-[0.28em] text-white/60">
                  YOUR EMAIL
                  <input
                    className="mt-3 w-full border-b border-white/10 bg-transparent py-3 text-white outline-none transition focus:border-glow focus:text-white"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email manzilingiz"
                    aria-invalid={Boolean(formErrors.email)}
                    required
                  />
                  {formErrors.email && <span className="mt-2 block text-sm text-[#ff6e6e]">{formErrors.email}</span>}
                </label>
              </div>
              <label className="group text-sm uppercase tracking-[0.28em] text-white/60">
                YOUR MESSAGE
                <textarea
                  className="mt-3 min-h-[180px] w-full border-b border-white/10 bg-transparent py-3 text-white outline-none transition focus:border-glow focus:text-white"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Qisqacha xabaringizni yozing"
                  aria-invalid={Boolean(formErrors.message)}
                  required
                />
                {formErrors.message && <span className="mt-2 block text-sm text-[#ff6e6e]">{formErrors.message}</span>}
              </label>
              <button type="submit" className="inline-flex items-center justify-center gap-2 self-start rounded-full border border-glow px-8 py-3 text-sm uppercase tracking-[0.35em] text-white transition hover:bg-glow hover:text-black">
                SEND MESSAGE <ArrowRight className="h-4 w-4" />
              </button>
              {formStatus && <p className="text-sm text-glow">{formStatus}</p>}
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-black px-6 py-10">
        <div className="container mx-auto flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-lg font-semibold tracking-[0.35em] text-white">MIRODIL.</p>
            <p className="mt-2 text-sm text-white/60">DEVELOPER / TELEGRAM BOT CREATOR</p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm text-white/70">
            <a href="https://t.me/Mirahmedov_44" target="_blank" rel="noreferrer" className="transition hover:text-glow">Telegram</a>
            <a href="https://instagram.com/mirahmedov" target="_blank" rel="noreferrer" className="transition hover:text-glow">Instagram</a>
          </div>
        </div>
        <div className="mt-10 flex items-center justify-between text-sm text-white/50">
          <span>© 2026 MIRODIL MIRAHMEDOV</span>
          <span className="inline-flex items-center gap-2 text-glow">
            <span className="h-2.5 w-2.5 rounded-full bg-glow" /> ONLINE
          </span>
        </div>
      </footer>

      <motion.div
        className={`pointer-events-none fixed left-0 top-0 z-[60] hidden h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-glow/60 transition-all duration-200 ease-out lg:block ${cursorType === 'hover' ? 'scale-110 opacity-100' : 'opacity-70'}`}
        animate={{ x: cursorPos.x, y: cursorPos.y, scale: cursorType === 'hover' ? 1.15 : 1 }}
        transition={{ type: 'spring', stiffness: 250, damping: 20 }}
      />
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[60] hidden h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-glow shadow-glow lg:block"
        animate={{ x: cursorPos.x, y: cursorPos.y }}
        transition={{ type: 'spring', stiffness: 300, damping: 18 }}
      />
    </div>
  );
}

export default App;
