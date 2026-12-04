import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  Cable,
  Check,
  ChevronDown,
  ClipboardCheck,
  Clock3,
  Factory,
  HardHat,
  House,
  Lightbulb,
  Mail,
  MapPin,
  Menu,
  Phone,
  PlugZap,
  Send,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";

const logo = "/assets/sri-sai-ram-logo-display.png";
const services = [
  { title: "Electrical Installation", icon: PlugZap, text: "Thoughtful electrical installation for new spaces, upgrades, and fit-outs." },
  { title: "Industrial Electrical Works", icon: Factory, text: "Electrical works planned around demanding industrial environments." },
  { title: "Residential Electrical Solutions", icon: House, text: "Practical electrical solutions for homes, renovations, and new builds." },
  { title: "Commercial Electrical Works", icon: BriefcaseBusiness, text: "Dependable electrical support for offices, retail, and commercial spaces." },
  { title: "Electrical Maintenance", icon: Wrench, text: "Maintenance support to help keep electrical systems operating reliably." },
  { title: "Wiring & Cable Management", icon: Cable, text: "Organised wiring and cable routing with care for safety and accessibility." },
  { title: "Electrical Panel Installation", icon: ClipboardCheck, text: "Panel installation and related work matched to project requirements." },
  { title: "Lighting Solutions", icon: Lightbulb, text: "Lighting installation that balances utility, comfort, and appearance." },
  { title: "Power Distribution", icon: Zap, text: "Power distribution work designed around the needs of your property." },
];

const benefits = [
  { icon: BadgeCheck, title: "Quality Workmanship", text: "Careful execution and attention to detail at every stage." },
  { icon: ShieldCheck, title: "Safety-Focused Approach", text: "Safety considered throughout planning and delivery." },
  { icon: PlugZap, title: "Reliable Solutions", text: "Practical recommendations tailored to your requirements." },
  { icon: HardHat, title: "Professional Service", text: "Clear communication and a considered working approach." },
  { icon: Sparkles, title: "Customer Satisfaction", text: "A focus on understanding your needs and expectations." },
  { icon: Clock3, title: "Timely Execution", text: "Work coordinated with care for agreed project schedules." },
];

const projectItems = [
  { title: "Industrial electrical installation", category: "Industrial", image: "photo-1581092160562-40aa08e78837", detail: "Illustrative industrial electrical-work image. This is a sample portfolio entry, not a verified Sri Sai Ram project." },
  { title: "Modern commercial workspace", category: "Commercial", image: "photo-1497366754035-f200968a6e72", detail: "Illustrative commercial interior image. Replace with an approved company project photo and details." },
  { title: "Residential lighting concept", category: "Residential", image: "photo-1600607687939-ce8a6c25118c", detail: "Illustrative residential interior image. This does not represent a completed company project." },
  { title: "Electrical planning & installation", category: "Electrical Installation", image: "photo-1518770660439-4636190af475", detail: "Illustrative electrical equipment image. Add verified project information before publishing it as company work." },
  { title: "Industrial systems workspace", category: "Industrial", image: "photo-1581092580497-e0d23cbdf1dc", detail: "Illustrative industrial engineering image, included as a visual placeholder only." },
  { title: "Contemporary residential space", category: "Residential", image: "photo-1600566753086-00f18fb6b3ea", detail: "Illustrative residential image. Replace with a real project photo when available." },
];

const imageUrl = (id, width = 1000) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`;

function usePageMeta(title, description) {
  useEffect(() => {
    document.title = `${title} | Sri Sai Ram Electrical Contractors`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", description);
  }, [title, description]);
}

function useReveal(pathname) {
  useEffect(() => {
    const nodes = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.12 },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [pathname]);
}

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);

  const nav = [
    ["Home", "/"],
    ["About Us", "/about"],
    ["Services", "/services"],
    ["Projects", "/projects"],
    ["Contact", "/contact"],
  ];

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="brand" aria-label="Sri Sai Ram Electrical Contractors home">
          <img src={logo} alt="Sri Sai Ram Electrical Contractors official logo" />
        </Link>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
        <nav className={`main-nav ${open ? "nav-open" : ""}`} aria-label="Main navigation">
          {nav.map(([label, path]) => (
            <NavLink key={path} to={path} end={path === "/"} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
              {label}
            </NavLink>
          ))}
          <Link className="button button-small nav-quote" to="/contact">Get a Quote <ArrowUpRight size={16} /></Link>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <img src={logo} alt="Sri Sai Ram Electrical Contractors official logo" />
          </Link>
          <p>Dependable electrical contracting, installation, maintenance, and engineering solutions.</p>
        </div>
        <div>
          <h3>Explore</h3>
          <Link to="/about">About us</Link><Link to="/services">Our services</Link><Link to="/projects">Projects</Link>
        </div>
        <div>
          <h3>Get in touch</h3>
          <Link to="/contact">Request a quotation <ArrowRight size={14} /></Link>
          <p className="footer-note">Contact details to be confirmed by the company.</p>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© {new Date().getFullYear()} Sri Sai Ram Electrical Contractors</span>
          <span>Built around safety, quality & reliability</span>
        </div>
      </div>
    </footer>
  );
}

function PageIntro({ eyebrow, title, text, image, imageAlt }) {
  return (
    <section className="page-intro">
      <div className="container page-intro-grid">
        <div className="page-intro-copy reveal">
          <div className="eyebrow"><span />{eyebrow}</div>
          <h1>{title}</h1>
          <p>{text}</p>
        </div>
        {image && <div className="page-intro-image reveal"><img src={imageUrl(image, 1200)} alt={imageAlt} /></div>}
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, text, align = "left" }) {
  return (
    <div className={`section-heading ${align === "center" ? "heading-center" : ""} reveal`}>
      <div className="eyebrow"><span />{eyebrow}</div>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function ServiceCard({ item, index }) {
  const Icon = item.icon;
  return (
    <article className="service-card reveal" style={{ "--delay": `${(index % 3) * 70}ms` }}>
      <div className="icon-box"><Icon size={23} strokeWidth={1.7} /></div>
      <h3>{item.title}</h3>
      <p>{item.text}</p>
      <Link to="/contact" aria-label={`Enquire about ${item.title}`} className="card-arrow"><ArrowUpRight size={17} /></Link>
    </article>
  );
}

function ServicesGrid({ limit }) {
  const items = limit ? services.slice(0, limit) : services;
  return <div className="service-grid">{items.map((item, index) => <ServiceCard key={item.title} item={item} index={index} />)}</div>;
}

function Benefits() {
  return (
    <div className="benefit-grid">
      {benefits.map(({ icon: Icon, title, text }, index) => (
        <article className="benefit-card reveal" key={title} style={{ "--delay": `${(index % 3) * 70}ms` }}>
          <div className="benefit-icon"><Icon size={21} strokeWidth={1.7} /></div>
          <div><h3>{title}</h3><p>{text}</p></div>
        </article>
      ))}
    </div>
  );
}

function ProjectCard({ project, onOpen, index }) {
  return (
    <button className="project-card reveal" onClick={() => onOpen(project)} style={{ "--delay": `${(index % 3) * 70}ms` }} aria-label={`View details: ${project.title}`}>
      <div className="project-image">
        <img src={imageUrl(project.image, 850)} alt={`Illustrative ${project.category.toLowerCase()} electrical project placeholder`} loading="lazy" />
        <span className="placeholder-tag">Illustrative image</span>
        <span className="project-open"><ArrowUpRight size={20} /></span>
      </div>
      <div className="project-info"><span>{project.category}</span><h3>{project.title}</h3></div>
    </button>
  );
}

function ProjectGallery({ compact = false }) {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const categories = ["All", "Industrial", "Commercial", "Residential", "Electrical Installation"];
  const filtered = (filter === "All" ? projectItems : projectItems.filter((item) => item.category === filter)).slice(0, compact ? 3 : undefined);

  useEffect(() => {
    if (!selected) return undefined;
    const closeOnEscape = (event) => { if (event.key === "Escape") setSelected(null); };
    window.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [selected]);

  return (
    <>
      {!compact && <div className="filter-row" role="group" aria-label="Filter projects">
        {categories.map((category) => <button key={category} className={filter === category ? "filter-chip selected" : "filter-chip"} onClick={() => setFilter(category)}>{category}</button>)}
      </div>}
      <div className="project-grid">{filtered.map((project, index) => <ProjectCard key={project.title} project={project} onOpen={setSelected} index={index} />)}</div>
      {selected && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}>
        <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <button className="modal-close" onClick={() => setSelected(null)} aria-label="Close project details"><X size={20} /></button>
          <img src={imageUrl(selected.image, 1100)} alt={`Illustrative ${selected.category.toLowerCase()} placeholder`} />
          <div className="modal-copy"><span className="eyebrow"><span />{selected.category}</span><h2 id="modal-title">{selected.title}</h2><p>{selected.detail}</p><p className="placeholder-notice">Demo image and description — not a confirmed company project.</p></div>
        </section>
      </div>}
    </>
  );
}

function Callout() {
  return (
    <section className="callout">
      <div className="container callout-inner reveal">
        <div><div className="eyebrow eyebrow-light"><span />LET'S GET STARTED</div><h2>Have an electrical project in mind?</h2><p>Tell us what you need. We’ll be ready to discuss the right next step.</p></div>
        <Link to="/contact" className="button button-gold">Request a quotation <ArrowRight size={17} /></Link>
      </div>
    </section>
  );
}

function Home() {
  usePageMeta("Reliable Electrical Solutions", "Delivering dependable electrical contracting, installation, maintenance, and engineering solutions with a commitment to quality and safety.");
  return (
    <>
      <section className="hero">
        <div className="hero-photo" />
        <div className="hero-grid-pattern" />
        <div className="container hero-content">
          <div className="hero-copy reveal">
            <div className="eyebrow eyebrow-light"><span />SRI SAI RAM ELECTRICAL CONTRACTORS</div>
            <h1>Powering your world with <em>reliable</em> electrical solutions.</h1>
            <p>Delivering dependable electrical contracting, installation, maintenance, and engineering solutions with a commitment to quality and safety.</p>
            <div className="hero-actions">
              <Link to="/services" className="button button-gold">Explore our services <ArrowRight size={17} /></Link>
              <Link to="/contact" className="button button-outline">Request a quotation <ArrowUpRight size={17} /></Link>
            </div>
            <div className="hero-proof"><span><ShieldCheck size={18} /> Safety-minded approach</span><i /><span><Zap size={17} /> Reliable electrical work</span></div>
          </div>
          <div className="hero-scroll"><ArrowDown size={16} /> SCROLL TO EXPLORE</div>
        </div>
        <div className="hero-side-label">POWERING WHAT MATTERS</div>
      </section>

      <section className="intro-section section-pad">
        <div className="container intro-grid">
          <div className="intro-visual reveal">
            <img src={imageUrl("photo-1581092160607-ee22621dd758", 1000)} alt="Electrical engineering professional reviewing industrial equipment" loading="lazy" />
            <div className="visual-caption"><Zap size={19} /><span>Powering projects<br /><strong>with purpose</strong></span></div>
            <div className="visual-outline" />
          </div>
          <div className="intro-copy reveal">
            <div className="eyebrow"><span />WHO WE ARE</div>
            <h2>Electrical expertise, grounded in <em>reliability.</em></h2>
            <p>Sri Sai Ram Electrical Contractors provides electrical contracting, installation, maintenance, and engineering solutions for a range of project needs.</p>
            <p>We approach every enquiry with a focus on understanding the requirements, working safely, and delivering quality workmanship.</p>
            <Link to="/about" className="text-link">Get to know us <ArrowRight size={16} /></Link>
            <div className="intro-rule"><span>01</span><i />A dependable partner for your electrical work</div>
          </div>
        </div>
      </section>

      <section className="services-section section-pad section-soft">
        <div className="container">
          <SectionHeading eyebrow="WHAT WE DO" title="Electrical solutions for every connection." text="Explore our suggested service areas. Scope and availability can be confirmed directly with the company." />
          <ServicesGrid limit={6} />
          <div className="section-link-row"><Link className="text-link" to="/services">View all services <ArrowRight size={16} /></Link></div>
        </div>
      </section>

      <section className="why-section section-pad">
        <div className="container why-layout">
          <div className="why-copy reveal">
            <div className="eyebrow eyebrow-light"><span />WHY SRI SAI RAM</div>
            <h2>A considered approach.<br /><em>Work you can rely on.</em></h2>
            <p>Electrical work deserves careful planning, clear communication, and a consistent commitment to safety and quality.</p>
            <Link to="/about" className="button button-outline">Our approach <ArrowRight size={16} /></Link>
            <div className="energy-line"><span /><span /><span /></div>
          </div>
          <div className="why-list">
            {benefits.slice(0, 4).map(({ icon: Icon, title, text }, index) => <article className="why-item reveal" key={title} style={{ "--delay": `${index * 70}ms` }}><div className="why-icon"><Icon size={20} /></div><div><h3>{title}</h3><p>{text}</p></div></article>)}
          </div>
        </div>
      </section>

      <section className="projects-section section-pad">
        <div className="container">
          <div className="section-topline"><SectionHeading eyebrow="PROJECT PORTFOLIO" title="A glimpse of the possibilities." text="Sample imagery illustrates project types only; these are not represented as completed company projects." /><Link className="text-link desktop-link" to="/projects">Explore project gallery <ArrowRight size={16} /></Link></div>
          <ProjectGallery compact />
          <div className="mobile-project-link"><Link className="text-link" to="/projects">Explore project gallery <ArrowRight size={16} /></Link></div>
        </div>
      </section>

      <section className="process-section section-pad section-soft">
        <div className="container">
          <SectionHeading eyebrow="HOW WE WORK" title="Straightforward from the start." text="A clear, practical process helps keep your project moving." align="center" />
          <div className="process-grid">
            {[["01", "Understand", "We learn about your project, priorities, and requirements."], ["02", "Plan", "We discuss a suitable scope and approach for the work."], ["03", "Deliver", "Work is carried out with care for quality and safety."], ["04", "Follow through", "We communicate clearly as the work progresses."]].map(([number, title, text]) => <article className="process-step reveal" key={number}><span className="step-number">{number}</span><div className="step-connector" /><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </div>
      </section>
      <Callout />
    </>
  );
}

function About() {
  usePageMeta("About Us", "Learn about Sri Sai Ram Electrical Contractors and our commitment to safety, quality workmanship, and reliable electrical solutions.");
  return (
    <>
      <PageIntro eyebrow="ABOUT SRI SAI RAM" title={<>Built on trust.<br /><em>Driven by quality.</em></>} text="We provide electrical contracting and engineering solutions with a clear focus on safety, dependable service, and quality workmanship." image="photo-1581092160562-40aa08e78837" imageAlt="Electrical professionals working with industrial equipment" />
      <section className="about-story section-pad">
        <div className="container about-story-grid">
          <div className="story-copy reveal"><div className="eyebrow"><span />OUR COMPANY</div><h2>Practical electrical solutions, with care at every connection.</h2><p>Sri Sai Ram Electrical Contractors supports electrical projects across installation, maintenance, and related engineering work. Every project begins with understanding the requirements and agreeing on a suitable scope.</p><p>Our approach is straightforward: communicate clearly, work responsibly, and give quality and safety the attention they deserve.</p><Link className="text-link" to="/services">Explore our services <ArrowRight size={16} /></Link></div>
          <div className="story-image reveal"><img src={imageUrl("photo-1581092580497-e0d23cbdf1dc", 900)} alt="Industrial engineering workspace with technical equipment" loading="lazy" /><div className="story-image-tag"><ShieldCheck size={19} /><span>Safety & quality<br /><strong>in every detail</strong></span></div></div>
        </div>
      </section>
      <section className="values-section section-pad section-soft">
        <div className="container"><SectionHeading eyebrow="WHAT GUIDES US" title="Our principles. Our promise." text="The standards we aim to bring to every enquiry and every project." align="center" /><div className="values-grid">
          {[{ icon: Zap, label: "Our Mission", text: "To deliver dependable electrical solutions with care for quality, safety, and the practical needs of each project." }, { icon: ArrowUpRight, label: "Our Vision", text: "To be a trusted electrical contracting partner, recognised for responsible work and reliable service." }, { icon: Check, label: "Our Commitment", text: "To listen carefully, communicate clearly, and approach each scope with professionalism and accountability." }].map(({ icon: Icon, label, text }, index) => <article className="value-card reveal" key={label} style={{ "--delay": `${index * 80}ms` }}><div className="value-icon"><Icon size={22} /></div><span className="value-index">0{index + 1}</span><h3>{label}</h3><p>{text}</p></article>)}
        </div></div>
      </section>
      <section className="safety-section section-pad">
        <div className="container safety-layout"><div className="safety-mark reveal"><ShieldCheck size={56} strokeWidth={1.15} /><span>SAFETY<br />FIRST</span></div><div className="safety-copy reveal"><div className="eyebrow"><span />SAFETY & QUALITY</div><h2>Good work starts with <em>doing it responsibly.</em></h2><p>We believe a responsible approach to electrical work means giving attention to planning, safe working practices, and quality at every stage. Specific standards, credentials, and project procedures are confirmed as part of each project scope.</p><p className="small-note">No certifications or accreditations are claimed on this website.</p></div></div>
      </section>
      <Callout />
    </>
  );
}

function Services() {
  usePageMeta("Services", "Explore suggested electrical services from Sri Sai Ram Electrical Contractors, including installation, maintenance, wiring, lighting, and power distribution.");
  return (
    <>
      <PageIntro eyebrow="OUR SERVICES" title={<>Electrical work, thoughtfully <em>delivered.</em></>} text="Explore our suggested service areas. The final scope and availability of each service should be confirmed with the company." image="photo-1518770660439-4636190af475" imageAlt="Electrical circuit board with detailed electronic components" />
      <section className="section-pad services-page-section"><div className="container"><div className="suggested-note"><Lightbulb size={18} /><p><strong>Suggested service list.</strong> These services are presented as editable possibilities and should be confirmed by Sri Sai Ram Electrical Contractors before publication as a confirmed offering.</p></div><ServicesGrid /></div></section>
      <section className="service-feature section-pad section-soft"><div className="container service-feature-grid"><img className="reveal" src={imageUrl("photo-1621905251918-48416bd8575a", 1000)} alt="Electrician carrying out careful electrical installation work" loading="lazy" /><div className="service-feature-copy reveal"><div className="eyebrow"><span />OUR WORKING APPROACH</div><h2>Work planned around your needs.</h2><p>Every project is different. We begin by learning what you need, then discuss the appropriate work, priorities, and next steps with you.</p><ul><li><Check size={16} /> Understand your requirements</li><li><Check size={16} /> Discuss scope and priorities</li><li><Check size={16} /> Approach work with safety in mind</li></ul><Link to="/contact" className="button button-primary">Discuss your project <ArrowRight size={16} /></Link></div></div></section>
      <Callout />
    </>
  );
}

function Projects() {
  usePageMeta("Projects", "Browse an illustrative project gallery for Sri Sai Ram Electrical Contractors. Images are temporary placeholders, not actual company projects.");
  return (
    <>
      <PageIntro eyebrow="PROJECT PORTFOLIO" title={<>Ideas made for <em>real-world needs.</em></>} text="Browse illustrative project categories to see the kinds of electrical work this company may support. All gallery images are temporary placeholders, not actual company projects." image="photo-1581092160562-40aa08e78837" imageAlt="Illustrative industrial engineering and electrical work image" />
      <section className="section-pad projects-page-section"><div className="container"><div className="gallery-disclaimer"><span className="disclaimer-icon"><Lightbulb size={18} /></span><p><strong>Illustrative portfolio only.</strong> Images and descriptions are demo placeholders. They do not represent verified Sri Sai Ram projects. Replace them with company-approved project photography and details.</p></div><ProjectGallery /></div></section>
      <Callout />
    </>
  );
}

const CONTACT_PHONE = "";
const CONTACT_EMAIL = "";
const WHATSAPP_NUMBER = "";
const COMPANY_ADDRESS = "";

function Contact() {
  usePageMeta("Contact Us", "Contact Sri Sai Ram Electrical Contractors to discuss an electrical project or request a quotation.");
  const [form, setForm] = useState({ name: "", phone: "", email: "", service: "", location: "", description: "" });
  const [notice, setNotice] = useState(null);
  const [errors, setErrors] = useState({});
  const update = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
    setErrors({ ...errors, [event.target.name]: "" });
    setNotice(null);
  };
  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.phone.trim() || !/^[+()\d\s-]{7,20}$/.test(form.phone.trim()) || form.phone.replace(/\D/g, "").length < 7) next.phone = "Enter a valid phone number.";
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email address.";
    if (!form.service) next.service = "Please select a service.";
    if (!form.location.trim()) next.location = "Please enter the project location.";
    if (!form.description.trim()) next.description = "Please describe your project.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };
  const submit = (event) => {
    event.preventDefault();
    if (!validate()) {
      setNotice({ kind: "error", text: "Please review the highlighted fields and try again." });
      return;
    }
    setNotice({ kind: "success", text: "Your enquiry is complete, but has not been sent or saved. This frontend-only form needs a configured backend or company contact details to deliver enquiries." });
  };
  const openWhatsApp = () => {
    if (!validate()) {
      setNotice({ kind: "error", text: "Please complete the required fields before preparing a WhatsApp enquiry." });
      return;
    }
    if (!WHATSAPP_NUMBER) {
      setNotice({ kind: "error", text: "WhatsApp is not configured yet. Add the company WhatsApp number to enable this enquiry option." });
      return;
    }
    const message = `Hello Sri Sai Ram Electrical Contractors,\n\nI'd like to request a quotation.\nName: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email || "Not provided"}\nService: ${form.service}\nProject location: ${form.location}\nProject details: ${form.description}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };
  return (
    <>
      <PageIntro eyebrow="CONTACT US" title={<>Let’s talk about your <em>project.</em></>} text="Share a few details about your electrical work and the team can follow up once company contact channels are configured." image="photo-1486406146926-c627a92ad1ab" imageAlt="Modern commercial building representing a potential electrical project" />
      <section className="section-pad contact-section"><div className="container contact-layout">
        <div className="contact-sidebar reveal"><div className="eyebrow"><span />GET IN TOUCH</div><h2>Start with a conversation.</h2><p>Tell us what you have in mind. Include your location and any details that will help describe the work.</p>
          <div className="contact-methods">
            <div className="contact-method"><div className="contact-method-icon"><Phone size={19} /></div><div><span>PHONE</span>{CONTACT_PHONE ? <a href={`tel:${CONTACT_PHONE.replace(/\s+/g, "")}`}>{CONTACT_PHONE}</a> : <strong>Company number to be added</strong>}</div></div>
            <div className="contact-method"><div className="contact-method-icon"><Mail size={19} /></div><div><span>EMAIL</span>{CONTACT_EMAIL ? <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> : <strong>Company email to be added</strong>}</div></div>
            <div className="contact-method"><div className="contact-method-icon"><MapPin size={19} /></div><div><span>LOCATION</span>{COMPANY_ADDRESS ? <a href={`https://maps.google.com/?q=${encodeURIComponent(COMPANY_ADDRESS)}`} target="_blank" rel="noreferrer">{COMPANY_ADDRESS}</a> : <strong>Address to be confirmed</strong>}</div></div>
          </div>
          <div className="contact-sidebar-note"><ShieldCheck size={18} /><span>Your information stays in this browser. The form does not transmit or store it.</span></div>
        </div>
        <form className="quote-form reveal" onSubmit={submit} noValidate>
          <div className="form-heading"><div><span>ENQUIRY FORM</span><h2>Request a quotation</h2></div><span className="required-note">* Required</span></div>
          <div className="form-grid">
            <Field label="Full name" name="name" value={form.name} onChange={update} error={errors.name} required placeholder="Your name" />
            <Field label="Phone number" name="phone" type="tel" value={form.phone} onChange={update} error={errors.phone} required placeholder="+91 00000 00000" />
            <Field label="Email address" name="email" type="email" value={form.email} onChange={update} error={errors.email} placeholder="you@example.com" />
            <div className="form-field"><label htmlFor="service">Service required <b>*</b></label><div className="select-wrap"><select id="service" name="service" value={form.service} onChange={update} aria-invalid={Boolean(errors.service)}><option value="">Select a service</option>{services.map((service) => <option key={service.title}>{service.title}</option>)}</select><ChevronDown size={17} /></div>{errors.service && <small className="field-error">{errors.service}</small>}</div>
            <Field label="Project location" name="location" value={form.location} onChange={update} error={errors.location} required placeholder="City, area or site location" wide />
            <div className="form-field full-field"><label htmlFor="description">Project description <b>*</b></label><textarea id="description" name="description" rows="5" value={form.description} onChange={update} placeholder="Tell us a little about the work you need..." aria-invalid={Boolean(errors.description)} />{errors.description && <small className="field-error">{errors.description}</small>}</div>
          </div>
          {notice && <div className={`form-notice ${notice.kind}`} role="status">{notice.kind === "success" ? <Check size={18} /> : <Zap size={18} />}{notice.text}</div>}
          <div className="form-actions"><button type="submit" className="button button-primary">Request a quotation <Send size={16} /></button><button type="button" className="button button-whatsapp" onClick={openWhatsApp}>Enquire on WhatsApp <ArrowUpRight size={16} /></button></div>
          <p className="form-privacy">Submitting this form does not send your information. Backend delivery can be added when company contact details are available.</p>
        </form>
      </div></section>
      <Callout />
    </>
  );
}

function Field({ label, name, value, onChange, error, required, type = "text", placeholder, wide }) {
  return <div className={`form-field ${wide ? "full-field" : ""}`}><label htmlFor={name}>{label} {required && <b>*</b>}</label><input id={name} name={name} type={type} value={value} onChange={onChange} placeholder={placeholder} aria-invalid={Boolean(error)} />{error && <small className="field-error">{error}</small>}</div>;
}

function NotFound() {
  return <section className="not-found"><div className="eyebrow"><span />404 — PAGE NOT FOUND</div><h1>This connection isn’t here.</h1><p>The page may have moved. Return to the homepage to continue.</p><Link className="button button-primary" to="/">Back to home <ArrowRight size={17} /></Link></section>;
}

export default function App() {
  const location = useLocation();
  useReveal(location.pathname);
  useEffect(() => { window.scrollTo({ top: 0, behavior: "smooth" }); }, [location.pathname]);
  return <><a href="#main-content" className="skip-link">Skip to content</a><Header /><main id="main-content"><Routes><Route path="/" element={<Home />} /><Route path="/about" element={<About />} /><Route path="/services" element={<Services />} /><Route path="/projects" element={<Projects />} /><Route path="/contact" element={<Contact />} /><Route path="*" element={<NotFound />} /></Routes></main><Footer /></>;
}
