import { useState, useEffect, useRef } from "react";
import {
  ArrowRight, ArrowUpRight, ChevronDown, Menu, X,
  Code2, Database, Globe, Layers, Smartphone, Palette,
  Star, Zap, Shield, Users, Award, CheckCircle2,
  Mail, Phone, MapPin, Quote, TrendingUp, Clock, Heart
} from "lucide-react";
import "./App.css";

/* ─── DATA ─────────────────────────────────────────── */
const NAV = ["Work", "Services", "Team", "Clients", "Contact"];

const STATS = [
  { n: "150+", l: "Projects Shipped" },
  { n: "98%", l: "Client Satisfaction" },
  { n: "5+", l: "Years Active" },
  { n: "80+", l: "Happy Clients" },
];

const PROJECTS = [
  {
    id: 1,
    title: "FinTrack Pro",
    cat: "SaaS Dashboard",
    desc: "Real-time financial analytics platform with AI-driven insights, multi-account management and automated reporting for 10,000+ daily users.",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=85&auto=format&fit=crop",
    tags: ["React", "Node.js", "MySQL"],
    color: "#00CFFF",
    result: "3× faster reporting",
    span: "large",
  },
  {
    id: 2,
    title: "LuxeCart",
    cat: "E-Commerce Platform",
    desc: "Premium online retail experience with AR product preview, seamless checkout, and real-time inventory.",
    img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900&q=85&auto=format&fit=crop",
    tags: ["MERN Stack", "Stripe", "Redis"],
    color: "#8B5CF6",
    result: "₹2.4Cr revenue/mo",
    span: "small",
  },
  {
    id: 3,
    title: "MediCare HMS",
    cat: "Healthcare System",
    desc: "Full hospital management — appointments, EMR, billing and OPD/IPD management for 500+ staff.",
    img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&q=85&auto=format&fit=crop",
    tags: ["React", "MySQL", "Node.js"],
    color: "#10D98C",
    result: "40% admin time saved",
    span: "small",
  },
  {
    id: 4,
    title: "NestFinder",
    cat: "Real Estate Portal",
    desc: "Property discovery platform with interactive maps, virtual 360° tours, mortgage calculators and lead CRM.",
    img: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=900&q=85&auto=format&fit=crop",
    tags: ["MERN", "Maps API", "MongoDB"],
    color: "#F5C842",
    result: "12,000 monthly users",
    span: "large",
  },
  {
    id: 5,
    title: "EduSpark",
    cat: "Ed-Tech Platform",
    desc: "Video-first learning platform with live classes, quizzes, certifications and progress analytics.",
    img: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=900&q=85&auto=format&fit=crop",
    tags: ["React", "Node.js", "AWS"],
    color: "#FF5C7A",
    result: "50,000 learners",
    span: "small",
  },
  {
    id: 6,
    title: "Spice Story",
    cat: "Restaurant Brand",
    desc: "Multi-location restaurant brand site with online ordering, table reservations and digital menu management.",
    img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=85&auto=format&fit=crop",
    tags: ["React", "Express", "MySQL"],
    color: "#00CFFF",
    result: "2× order conversions",
    span: "small",
  },
];

const SERVICES = [
  { icon: Layers, title: "MERN Stack Development", desc: "Full-stack applications with MongoDB, Express, React & Node — architected for speed, scale and maintainability.", accent: "#00CFFF" },
  { icon: Database, title: "MySQL & Backend APIs", desc: "Robust relational databases, performant REST/GraphQL APIs, authentication systems and microservices.", accent: "#8B5CF6" },
  { icon: Globe, title: "High-Converting Landing Pages", desc: "SEO-optimised, CRO-focused landing pages that turn ad traffic into paying customers. A/B test ready.", accent: "#F5C842" },
  { icon: Palette, title: "UI/UX Design Systems", desc: "Research-driven design from wireframe to pixel-perfect prototype. We build design systems, not just screens.", accent: "#10D98C" },
  { icon: Smartphone, title: "Responsive & PWA", desc: "Mobile-first, PWA-enabled experiences that work flawlessly on every device and network condition.", accent: "#FF5C7A" },
  { icon: Code2, title: "Custom Web Applications", desc: "Bespoke web apps — dashboards, portals, SaaS tools — built precisely to your business workflow.", accent: "#A78BFA" },
];

const TEAM = [
  {
    name: "Yash Bhadana",
    title: "Founder & CEO",
    role: "Full-Stack Architect",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=90&auto=format&fit=crop&crop=face",
    bio: "Visionary technologist with 5+ years building scalable digital products. Expert in system design, client strategy and MERN architecture.",
    skills: ["System Design", "MERN Stack", "Team Leadership"],
    accent: "#00CFFF",
    projects: "60+",
  },
  {
    name: "Sachin Choudhary",
    title: "Co-Founder & CTO",
    role: "Backend & Cloud Expert",
    img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&q=90&auto=format&fit=crop&crop=face",
    bio: "Technical architect behind our most complex products. Deep expertise in databases, cloud infrastructure and API performance.",
    skills: ["MySQL & DBs", "Cloud & DevOps", "API Architecture"],
    accent: "#8B5CF6",
    projects: "55+",
  },
  {
    name: "Vivek Sharma",
    title: "Lead Frontend Developer",
    role: "React & Animation Specialist",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=90&auto=format&fit=crop&crop=face",
    bio: "Frontend craftsman obsessed with performance and motion. Builds React apps that don't just work — they delight users at every interaction.",
    skills: ["React / Vite", "CSS Animation", "Performance"],
    accent: "#10D98C",
    projects: "45+",
  },
  {
    name: "Sanjana Thakur",
    title: "Lead UI/UX Designer",
    role: "Design Systems & Research",
    img: "https://images.unsplash.com/photo-1494790108755-2616b9e77c39?w=600&q=90&auto=format&fit=crop&crop=face",
    bio: "Award-winning designer who bridges business goals and user psychology. Creates design systems that scale and interfaces that convert.",
    skills: ["UI/UX Design", "Figma Systems", "User Research"],
    accent: "#FF5C7A",
    projects: "40+",
  },
];

const TESTIMONIALS = [
  {
    name: "Rahul Mehta",
    title: "CEO, FinTrack Pro",
    img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=85&auto=format&fit=crop&crop=face",
    text: "CTR Infotech didn't just build our dashboard — they redesigned how our team thinks about data. The product launched ahead of schedule and our users love it.",
    rating: 5,
    country: "🇮🇳 Mumbai",
  },
  {
    name: "Priya Nair",
    title: "Founder, LuxeCart",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=85&auto=format&fit=crop&crop=face",
    text: "Our e-commerce revenue doubled in three months after the new platform. Their MERN expertise is unmatched, and the design quality rivals top global agencies.",
    rating: 5,
    country: "🇮🇳 Bangalore",
  },
  {
    name: "Dr. Arvind Singh",
    title: "Director, MediCare HMS",
    img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&q=85&auto=format&fit=crop&crop=face",
    text: "Complex requirements, tight deadlines — CTR delivered on both. Our hospital staff adapted in days. The admin efficiency gains have been remarkable.",
    rating: 5,
    country: "🇮🇳 Delhi",
  },
];

const CLIENT_LOGOS = [
  { name: "Tata Digital", abbr: "TD" },
  { name: "InfraGrow", abbr: "IG" },
  { name: "BharatPay", abbr: "BP" },
  { name: "SwiftLogix", abbr: "SL" },
  { name: "NovaMed", abbr: "NM" },
  { name: "UrbanNest", abbr: "UN" },
  { name: "EduFlex", abbr: "EF" },
  { name: "GreenRoute", abbr: "GR" },
];

const PROCESS = [
  { n: "01", t: "Discovery", d: "Deep dive into your business goals, users, and technical requirements to define the perfect solution." },
  { n: "02", t: "Design", d: "Wireframes, prototypes, and a complete UI design system — approved by you before a line of code is written." },
  { n: "03", t: "Build", d: "Agile sprints with weekly demos. Clean, documented, scalable code using modern best practices throughout." },
  { n: "04", t: "Launch & Scale", d: "Deployment, performance tuning, and post-launch support. We stay with you beyond delivery." },
];

/* ─── HOOKS ─────────────────────────────────────────── */
function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setV(true); }, { threshold });
    if (ref.current) o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  return [ref, v];
}

function useCounter(target, active) {
  const [c, setC] = useState(0);
  useEffect(() => {
    if (!active) return;
    const num = parseInt(target);
    const dur = 1800;
    const steps = 60;
    let i = 0;
    const t = setInterval(() => {
      i++;
      setC(Math.round(num * (i / steps)));
      if (i >= steps) clearInterval(t);
    }, dur / steps);
    return () => clearInterval(t);
  }, [active, target]);
  return c;
}

/* ─── CURSOR ─────────────────────────────────────────── */
function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const ring_pos = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const move = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (dot.current) {
        dot.current.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
      }
    };
    window.addEventListener("mousemove", move);
    let raf;
    const lerp = () => {
      ring_pos.current.x += (pos.current.x - ring_pos.current.x) * 0.12;
      ring_pos.current.y += (pos.current.y - ring_pos.current.y) * 0.12;
      if (ring.current) {
        ring.current.style.transform = `translate(${ring_pos.current.x}px,${ring_pos.current.y}px)`;
      }
      raf = requestAnimationFrame(lerp);
    };
    raf = requestAnimationFrame(lerp);
    const over = () => ring.current?.classList.add("big");
    const out = () => ring.current?.classList.remove("big");
    document.querySelectorAll("a,button,[data-hover]").forEach(el => {
      el.addEventListener("mouseenter", over);
      el.addEventListener("mouseleave", out);
    });
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
  }, []);
  return (
    <>
      <div ref={dot} className="cursor-dot" />
      <div ref={ring} className="cursor-ring" />
    </>
  );
}

/* ─── NAVBAR ─────────────────────────────────────────── */
function Navbar() {
  const [s, setS] = useState(false);
  const [m, setM] = useState(false);
  useEffect(() => {
    const fn = () => setS(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const go = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setM(false);
  };
  return (
    <nav className={`nav ${s ? "nav--solid" : ""}`}>
      <div className="nav__inner">
        <div className="nav__logo" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <div className="nav__badge">CTR</div>
          <span>Infotech</span>
        </div>
        <ul className="nav__links">
          {NAV.map(l => <li key={l} onClick={() => go(l)}>{l}</li>)}
        </ul>
        <button className="nav__cta" onClick={() => go("Contact")}>
          Start a Project <ArrowRight size={15} />
        </button>
        <button className="nav__ham" onClick={() => setM(!m)}>
          {m ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      <div className={`nav__mobile ${m ? "open" : ""}`}>
        {NAV.map(l => <div key={l} className="nav__mobile-link" onClick={() => go(l)}>{l}</div>)}
        <button className="nav__cta mt" onClick={() => go("Contact")}>Start a Project →</button>
      </div>
    </nav>
  );
}

/* ─── HERO ─────────────────────────────────────────── */
function Hero() {
  const words = ["Scalable", "Stunning", "Profitable", "Powerful"];
  const [wi, setWi] = useState(0);
  const [fade, setFade] = useState(true);
  useEffect(() => {
    const t = setInterval(() => {
      setFade(false);
      setTimeout(() => { setWi(p => (p + 1) % words.length); setFade(true); }, 400);
    }, 2400);
    return () => clearInterval(t);
  }, []);
  return (
    <section id="home" className="hero">
      <div className="hero__noise" />
      <div className="hero__orb hero__orb--1" />
      <div className="hero__orb hero__orb--2" />
      <div className="hero__orb hero__orb--3" />
      <div className="hero__grid" />

      <div className="hero__content">
        <div className="hero__eyebrow">
          <span className="hero__dot" />
          India's Premium Web Development Studio
          <span className="hero__dot" />
        </div>

        <h1 className="hero__title">
          We Build{" "}
          <span className={`hero__word ${fade ? "in" : "out"}`}>
            {words[wi]}
          </span>
          <br />
          <em className="hero__italic">Digital Products</em>
        </h1>

        <p className="hero__sub">
          CTR Infotech crafts full-stack web applications, dashboards, and brand experiences
          that your clients will remember — and your competitors will envy.
        </p>

        <div className="hero__actions">
          <button className="btn-brand" onClick={() => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" })}>
            See Our Work <ArrowRight size={17} />
          </button>
          <button className="btn-outline" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
            Get a Free Quote
          </button>
        </div>

        <div className="hero__proof">
          <div className="hero__faces">
            {["?w=60&q=80&auto=format&fit=crop&crop=face&seed=1", "?w=60&q=80&auto=format&fit=crop&crop=face&seed=2", "?w=60&q=80&auto=format&fit=crop&crop=face&seed=3"].map((s, i) => (
              <img key={i} src={`https://images.unsplash.com/photo-150${7003211169 + i * 1000}-0a1dd7228f2d${s}`} alt="" className="hero__face" />
            ))}
          </div>
          <span className="hero__proof-text"><strong>80+ clients</strong> trust us worldwide</span>
          <div className="hero__stars">{"★★★★★"}</div>
        </div>
      </div>

      <div className="hero__scroll" onClick={() => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" })}>
        <span>Scroll</span>
        <ChevronDown size={16} />
      </div>

      <div className="hero__ticker">
        <div className="hero__ticker-inner">
          {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((c, i) => (
            <span key={i} className="hero__ticker-item">{c.name}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── STATS ─────────────────────────────────────────── */
function Stats() {
  const [ref, v] = useInView();
  const counts = STATS.map(s => useCounter(s.n, v));
  return (
    <section className="stats" ref={ref}>
      <div className="stats__inner">
        {STATS.map((s, i) => (
          <div key={i} className={`stats__card ${v ? "in" : ""}`} style={{ animationDelay: `${i * 0.12}s` }}>
            <div className="stats__num">
              {counts[i]}{s.n.includes("+") ? "+" : s.n.includes("%") ? "%" : ""}
            </div>
            <div className="stats__label">{s.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── WORK ─────────────────────────────────────────── */
function Work() {
  const [ref, v] = useInView();
  const large = PROJECTS.filter(p => p.span === "large");
  const small = PROJECTS.filter(p => p.span === "small");
  return (
    <section id="work" className="section work" ref={ref}>
      <div className="section__head">
        <div className="eyebrow">Selected Work</div>
        <h2 className="h2">Projects That <em>Move Needles</em></h2>
        <p className="section__sub">Every project ships with a measurable outcome. Here's proof.</p>
      </div>
      <div className="work__grid">
        {PROJECTS.map((p, i) => (
          <div key={p.id} className={`work__card work__card--${p.span} ${v ? "in" : ""}`} style={{ animationDelay: `${i * 0.08}s` }}>
            <div className="work__img-wrap">
              <img src={p.img} alt={p.title} className="work__img" loading="lazy" />
              <div className="work__overlay">
                <div className="work__overlay-inner">
                  <div className="work__tags">{p.tags.map(t => <span key={t}>{t}</span>)}</div>
                  <div className="work__result" style={{ color: p.color }}>
                    <TrendingUp size={14} /> {p.result}
                  </div>
                </div>
              </div>
            </div>
            <div className="work__info">
              <div className="work__cat" style={{ color: p.color }}>{p.cat}</div>
              <h3 className="work__title">{p.title}</h3>
              <p className="work__desc">{p.desc}</p>
              <div className="work__cta">
                View Case Study <ArrowUpRight size={14} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── SERVICES ─────────────────────────────────────── */
function Services() {
  const [ref, v] = useInView();
  return (
    <section id="services" className="section services" ref={ref}>
      <div className="services__bg" />
      <div className="section__head">
        <div className="eyebrow">What We Build</div>
        <h2 className="h2">Full-Service <em>Studio</em></h2>
        <p className="section__sub">We don't outsource. Every line of code and pixel is crafted in-house by our team.</p>
      </div>
      <div className="services__grid">
        {SERVICES.map(({ icon: Icon, title, desc, accent }, i) => (
          <div key={i} className={`services__card ${v ? "in" : ""}`} style={{ animationDelay: `${i * 0.1}s`, "--ac": accent }}>
            <div className="services__icon">
              <Icon size={22} />
            </div>
            <h3>{title}</h3>
            <p>{desc}</p>
            <div className="services__arrow">
              <ArrowUpRight size={16} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── PROCESS ─────────────────────────────────────── */
function Process() {
  const [ref, v] = useInView();
  return (
    <section className="section process" ref={ref}>
      <div className="section__head">
        <div className="eyebrow">How We Work</div>
        <h2 className="h2">Our <em>4-Step</em> Process</h2>
        <p className="section__sub">Clarity at every stage. No surprises, no delays.</p>
      </div>
      <div className="process__row">
        {PROCESS.map((p, i) => (
          <div key={i} className={`process__step ${v ? "in" : ""}`} style={{ animationDelay: `${i * 0.15}s` }}>
            <div className="process__num">{p.n}</div>
            <div className="process__line" />
            <h3 className="process__title">{p.t}</h3>
            <p className="process__desc">{p.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── TEAM ─────────────────────────────────────────── */
function Team() {
  const [ref, v] = useInView();
  return (
    <section id="team" className="section team" ref={ref}>
      <div className="section__head">
        <div className="eyebrow">The Minds Behind CTR</div>
        <h2 className="h2">Meet the <em>Dream Team</em></h2>
        <p className="section__sub">Four specialists. One obsession: building products that perform.</p>
      </div>
      <div className="team__grid">
        {TEAM.map((m, i) => (
          <div key={i} className={`team__card ${v ? "in" : ""}`} style={{ animationDelay: `${i * 0.12}s`, "--ac": m.accent }}>
            <div className="team__img-wrap">
              <img src={m.img} alt={m.name} className="team__img" />
              <div className="team__img-glow" />
              <div className="team__badge" style={{ background: m.accent }}>{m.projects} projects</div>
            </div>
            <div className="team__body">
              <div className="team__role" style={{ color: m.accent }}>{m.role}</div>
              <h3 className="team__name">{m.name}</h3>
              <div className="team__title-text">{m.title}</div>
              <p className="team__bio">{m.bio}</p>
              <div className="team__skills">
                {m.skills.map(s => <span key={s} style={{ borderColor: `${m.accent}40`, color: m.accent }}>{s}</span>)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── CLIENTS ─────────────────────────────────────── */
function Clients() {
  const [ref, v] = useInView();
  return (
    <section id="clients" className="section clients" ref={ref}>
      <div className="section__head">
        <div className="eyebrow">Trusted By</div>
        <h2 className="h2">Brands That <em>Chose Us</em></h2>
        <p className="section__sub">From funded startups to established enterprises — they all trusted CTR Infotech.</p>
      </div>
      <div className="clients__logos">
        {CLIENT_LOGOS.map((c, i) => (
          <div key={i} className={`clients__logo ${v ? "in" : ""}`} style={{ animationDelay: `${i * 0.07}s` }}>
            <div className="clients__logo-abbr">{c.abbr}</div>
            <div className="clients__logo-name">{c.name}</div>
          </div>
        ))}
      </div>

      <div className="testimonials__grid">
        {TESTIMONIALS.map((t, i) => (
          <div key={i} className={`testimonial ${v ? "in" : ""}`} style={{ animationDelay: `${0.5 + i * 0.15}s` }}>
            <div className="testimonial__top">
              <Quote size={28} className="testimonial__icon" />
              <div className="testimonial__stars">{"★".repeat(t.rating)}</div>
            </div>
            <p className="testimonial__text">"{t.text}"</p>
            <div className="testimonial__author">
              <img src={t.img} alt={t.name} className="testimonial__avatar" />
              <div>
                <div className="testimonial__name">{t.name}</div>
                <div className="testimonial__role">{t.title}</div>
                <div className="testimonial__country">{t.country}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── CTA BAND ─────────────────────────────────────── */
function CTABand() {
  return (
    <section className="ctaband">
      <div className="ctaband__orb" />
      <div className="ctaband__inner">
        <div className="ctaband__left">
          <div className="eyebrow" style={{ color: "#00CFFF" }}>Limited Slots — Q3 2025</div>
          <h2 className="h2" style={{ color: "#fff" }}>Ready to Build <em>Something Iconic?</em></h2>
          <p style={{ color: "rgba(240,244,255,0.6)", marginTop: "1rem", maxWidth: 480, lineHeight: 1.7 }}>
            We take on 4–6 new clients per quarter to ensure quality. If you have a project in mind, now is the time.
          </p>
          <div className="ctaband__perks">
            {["Free discovery call", "Fixed-price quotes", "Weekly progress reports", "Source code ownership"].map(p => (
              <div key={p} className="ctaband__perk"><CheckCircle2 size={16} />{p}</div>
            ))}
          </div>
        </div>
        <div className="ctaband__right">
          <div className="ctaband__card">
            <div className="ctaband__card-title">What happens next?</div>
            {[
              { icon: Clock, t: "1 Business Day", d: "We review your inquiry" },
              { icon: Users, t: "Free 30-min Call", d: "Discovery & planning session" },
              { icon: Zap, t: "Proposal in 48hrs", d: "Detailed scope & pricing" },
            ].map(({ icon: Icon, t, d }) => (
              <div key={t} className="ctaband__step">
                <div className="ctaband__step-icon"><Icon size={16} /></div>
                <div><strong>{t}</strong><br /><span style={{ color: "rgba(240,244,255,0.5)", fontSize: "0.82rem" }}>{d}</span></div>
              </div>
            ))}
            <button className="btn-brand w100" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
              Start Your Project <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── CONTACT ─────────────────────────────────────── */
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", company: "", budget: "", msg: "" });
  const [sent, setSent] = useState(false);
  const h = e => setForm({ ...form, [e.target.name]: e.target.value });
  return (
    <section id="contact" className="section contact">
      <div className="contact__inner">
        <div className="contact__left">
          <div className="eyebrow">Get In Touch</div>
          <h2 className="h2">Let's Build <em>Together</em></h2>
          <p className="section__sub" style={{ textAlign: "left", maxWidth: 400 }}>
            Drop us a message and we'll come back to you with a clear plan and transparent pricing within 24 hours.
          </p>
          <div className="contact__info">
            <a href="mailto:info@ctrinfotech.com" className="contact__item">
              <Mail size={18} /> info@ctrinfotech.com
            </a>
            <a href="tel:+919800000000" className="contact__item">
              <Phone size={18} /> +91 98XXX XXXXX
            </a>
            <div className="contact__item">
              <MapPin size={18} /> India — Serving Clients Worldwide
            </div>
          </div>
          <div className="contact__trust">
            {["NDA on request", "IP stays with you", "Agile delivery"].map(t => (
              <div key={t} className="contact__trust-item"><Shield size={14} />{t}</div>
            ))}
          </div>
        </div>
        <div className="contact__form-wrap">
          {sent ? (
            <div className="contact__thanks">
              <Heart size={40} className="contact__heart" />
              <h3>We've got your message!</h3>
              <p>Our team will respond within 24 hours with a clear path forward.</p>
              <button className="btn-brand" onClick={() => setSent(false)}>Send Another</button>
            </div>
          ) : (
            <form className="contact__form" onSubmit={e => { e.preventDefault(); setSent(true); }}>
              <div className="form__row">
                <div className="form__field">
                  <label>Full Name *</label>
                  <input name="name" placeholder="Rahul Mehta" value={form.name} onChange={h} required />
                </div>
                <div className="form__field">
                  <label>Work Email *</label>
                  <input name="email" type="email" placeholder="rahul@company.com" value={form.email} onChange={h} required />
                </div>
              </div>
              <div className="form__row">
                <div className="form__field">
                  <label>Company / Startup</label>
                  <input name="company" placeholder="Your Company" value={form.company} onChange={h} />
                </div>
                <div className="form__field">
                  <label>Project Budget *</label>
                  <select name="budget" value={form.budget} onChange={h} required>
                    <option value="">Select range...</option>
                    <option>₹25,000 – ₹75,000</option>
                    <option>₹75,000 – ₹2,00,000</option>
                    <option>₹2,00,000 – ₹5,00,000</option>
                    <option>₹5,00,000+</option>
                  </select>
                </div>
              </div>
              <div className="form__field">
                <label>Tell us about your project *</label>
                <textarea name="msg" rows="4" placeholder="We need a full-stack SaaS dashboard with real-time analytics..." value={form.msg} onChange={h} required />
              </div>
              <button type="submit" className="btn-brand w100">
                Send Message — We'll Reply in 24hrs <ArrowRight size={16} />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

/* ─── FOOTER ─────────────────────────────────────── */
function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__brand">
          <div className="nav__logo">
            <div className="nav__badge">CTR</div>
            <span>Infotech</span>
          </div>
          <p>Building remarkable digital products for ambitious brands since 2019.</p>
          <div className="footer__tagline">
            <span>MERN</span><span>·</span><span>MySQL</span><span>·</span><span>UI/UX</span><span>·</span><span>Landing Pages</span>
          </div>
        </div>
        <div className="footer__nav">
          <div className="footer__col">
            <h4>Services</h4>
            {["MERN Stack", "MySQL & APIs", "Landing Pages", "UI/UX Design", "PWA & Mobile"].map(s => <a key={s} href="#">{s}</a>)}
          </div>
          <div className="footer__col">
            <h4>Company</h4>
            {["About Us", "Our Team", "Portfolio", "Process", "Contact"].map(s => <a key={s} href="#">{s}</a>)}
          </div>
          <div className="footer__col">
            <h4>Connect</h4>
            {["LinkedIn", "GitHub", "Dribbble", "Twitter / X", "Instagram"].map(s => <a key={s} href="#">{s}</a>)}
          </div>
        </div>
      </div>
      <div className="footer__bottom">
        <span>© 2024 CTR Infotech · All Rights Reserved</span>
        <span>Crafted with precision in India 🇮🇳</span>
      </div>
    </footer>
  );
}

/* ─── ROOT ─────────────────────────────────────────── */
export default function App() {
  return (
    <div className="app">
      <Cursor />
      <Navbar />
      <Hero />
      <Stats />
      <Work />
      <Services />
      <Process />
      <Team />
      <Clients />
      <CTABand />
      <Contact />
      <Footer />
    </div>
  );
}
