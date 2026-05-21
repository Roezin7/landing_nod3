import { useEffect, useMemo, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Bot,
  ChevronRight,
  Clock3,
  DatabaseZap,
  Gauge,
  Instagram,
  Layers3,
  LineChart,
  MessageCircle,
  MessagesSquare,
  Network,
  Send,
  ShieldCheck,
  Sparkles,
  Target,
  Workflow,
  Zap
} from "lucide-react";

const navItems = [
  { label: "Inicio", href: "#inicio" },
  { label: "Soluciones", href: "#soluciones" },
  { label: "Proceso", href: "#proceso" },
  { label: "Casos de uso", href: "#casos" },
  { label: "Contacto", href: "#contacto" }
];

const fadeUp = {
  hidden: { opacity: 0, y: 34 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } }
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } }
};

function BrandWatermark({ className = "" }) {
  return (
    <div className={`brand-watermark ${className}`} aria-hidden="true">
      <span className="brand-mark">
        <span className="mark-line mark-a" />
        <span className="mark-line mark-b" />
        <span className="mark-line mark-c" />
      </span>
    </div>
  );
}

function Logo({ compact = false }) {
  return (
    <a className="brand" href="#inicio" aria-label="Nod3 Studio">
      <img className="brand-image" src="/logo-nod3.png" alt="" onError={(event) => event.currentTarget.remove()} />
      <span className="brand-mark" aria-hidden="true">
        <span className="mark-line mark-a" />
        <span className="mark-line mark-b" />
        <span className="mark-line mark-c" />
      </span>
      {!compact && (
        <span className="brand-word">
          Nod<span>3</span>
        </span>
      )}
    </a>
  );
}

function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header ${isScrolled ? "is-scrolled" : ""}`}>
      <nav className="nav-shell" aria-label="Principal">
        <Logo />
        <div className="nav-links">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </div>
        <a className="btn btn-small btn-primary" href="#contacto">
          <span className="desktop-label">Solicitar diagnóstico</span>
          <span className="mobile-label">Diagnóstico</span>
          <ArrowRight size={16} />
        </a>
      </nav>
    </header>
  );
}

function AnimatedBackground() {
  const [mouse, setMouse] = useState({ x: 50, y: 20 });

  useEffect(() => {
    const onMove = (event) => {
      setMouse({
        x: (event.clientX / window.innerWidth) * 100,
        y: (event.clientY / window.innerHeight) * 100
      });
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div className="animated-bg" aria-hidden="true">
      <div
        className="cursor-glow"
        style={{
          "--mouse-x": `${mouse.x}%`,
          "--mouse-y": `${mouse.y}%`
        }}
      />
      <div className="grid-layer" />
      <motion.div
        className="orbital orbital-one"
        animate={{ rotate: 360 }}
        transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="orbital orbital-two"
        animate={{ rotate: -360 }}
        transition={{ duration: 46, repeat: Infinity, ease: "linear" }}
      />
      <svg className="background-waves" viewBox="0 0 1440 900" preserveAspectRatio="none">
        <motion.path
          d="M-80 220 C180 80 330 360 610 210 C850 82 1030 148 1520 72"
          animate={{ pathLength: [0.2, 1, 0.2], opacity: [0.18, 0.48, 0.18] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          d="M-120 620 C180 520 355 720 640 555 C900 405 1080 520 1540 362"
          animate={{ pathLength: [1, 0.25, 1], opacity: [0.12, 0.38, 0.12] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          d="M-80 430 C220 250 410 480 690 370 C980 255 1170 305 1510 205"
          animate={{ x: [-18, 18, -18], opacity: [0.08, 0.22, 0.08] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
      </svg>
      <div className="particle-field">
        {Array.from({ length: 22 }).map((_, index) => (
          <motion.span
            key={index}
            className="particle"
            style={{
              left: `${(index * 37) % 100}%`,
              top: `${(index * 19) % 100}%`
            }}
            animate={{ y: [-12, 18, -12], opacity: [0.15, 0.65, 0.15] }}
            transition={{
              duration: 4 + (index % 5),
              repeat: Infinity,
              delay: index * 0.16,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>
    </div>
  );
}

function ChatMockup() {
  return (
    <motion.div
      className="chat-mockup glass-panel"
      initial={{ opacity: 0, y: 26, rotate: -2 }}
      animate={{ opacity: 1, y: [0, -10, 0], rotate: 0 }}
      transition={{
        opacity: { duration: 0.9, delay: 0.35 },
        rotate: { duration: 0.9, delay: 0.35 },
        y: { duration: 7, repeat: Infinity, ease: "easeInOut" }
      }}
    >
      <div className="mockup-topbar">
        <span />
        <span />
        <span />
        <strong>Operación comercial</strong>
      </div>
      <div className="channel-row">
        <span>WhatsApp</span>
        <span>Instagram</span>
        <span>Web</span>
      </div>
      <div className="chat-thread">
        <motion.div
          className="bubble bubble-client"
          animate={{ x: [0, 4, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          Necesito cotizar servicio para 3 sucursales.
        </motion.div>
        <motion.div
          className="bubble bubble-ai"
          animate={{ x: [0, -4, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        >
          Recibido. Estoy validando datos, presupuesto y urgencia para ventas.
        </motion.div>
        <motion.div
          className="bubble bubble-system"
          animate={{ opacity: [0.72, 1, 0.72] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        >
          Seguimiento programado · 10:30 AM
        </motion.div>
        <div className="typing-line">
          <span />
          <span />
          <span />
        </div>
      </div>
    </motion.div>
  );
}

function DashboardMockup() {
  const bars = [62, 86, 44, 74, 58];
  return (
    <motion.div
      className="dashboard-mockup glass-panel"
      initial={{ opacity: 0, y: 34, rotate: 2 }}
      animate={{ opacity: 1, y: [0, 12, 0], rotate: 0 }}
      transition={{
        opacity: { duration: 0.9, delay: 0.55 },
        rotate: { duration: 0.9, delay: 0.55 },
        y: { duration: 8, repeat: Infinity, ease: "easeInOut" }
      }}
    >
      <div className="dash-header">
        <div>
          <span>Pipeline operativo</span>
          <strong>Seguimiento y ventas</strong>
        </div>
        <div className="status-pill">+18%</div>
      </div>
      <div className="dash-bars">
        {bars.map((height, index) => (
          <motion.span
            key={height}
            style={{ "--bar-height": `${height}%` }}
            initial={{ height: 10 }}
            animate={{ height: `${height}%` }}
            transition={{ duration: 1, delay: 0.8 + index * 0.08 }}
          />
        ))}
      </div>
      <div className="dash-states">
        <span>Nuevo</span>
        <span>Calificado</span>
        <span>Cita</span>
      </div>
      <div className="dash-footer">
        <span>12 tareas automáticas</span>
        <span>4 alertas críticas</span>
      </div>
    </motion.div>
  );
}

function HeroVisual() {
  return (
    <motion.div className="hero-visual" initial="hidden" animate="show" variants={stagger}>
      <img className="brand-art" src="/anuncio-nod3.jpeg" alt="" onError={(event) => event.currentTarget.remove()} />
      <BrandWatermark className="hero-watermark" />
      <motion.div
        className="system-core"
        animate={{ scale: [1, 1.05, 1], opacity: [0.82, 1, 0.82] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <span />
        <Network size={26} />
      </motion.div>
      <svg className="connection-lines" viewBox="0 0 640 520" aria-hidden="true">
        <motion.path
          d="M110 190 C210 80 365 110 448 206 C504 270 494 355 572 407"
          fill="none"
          stroke="url(#lineGradient)"
          strokeWidth="2"
          strokeDasharray="8 12"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.6, delay: 0.5 }}
        />
        <motion.path
          d="M92 360 C202 422 324 390 420 308"
          fill="none"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="2"
          strokeDasharray="10 14"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.4, delay: 0.75 }}
        />
        <motion.path
          d="M318 258 C356 188 446 166 540 146"
          fill="none"
          stroke="rgba(255,52,52,0.44)"
          strokeWidth="2"
          strokeDasharray="6 10"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: [0, 1, 0], opacity: [0, 1, 0] }}
          transition={{ duration: 3.8, delay: 1, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          d="M310 270 C242 322 210 378 150 442"
          fill="none"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="2"
          strokeDasharray="7 12"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: [0, 1, 0], opacity: [0, 0.7, 0] }}
          transition={{ duration: 4.4, delay: 1.3, repeat: Infinity, ease: "easeInOut" }}
        />
        <defs>
          <linearGradient id="lineGradient" x1="0" x2="1">
            <stop stopColor="#ff3434" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0.35" />
          </linearGradient>
        </defs>
      </svg>
      <ChatMockup />
      <DashboardMockup />
      <motion.div
        className="lead-card glass-panel"
        initial={{ opacity: 0, scale: 0.88, y: 22 }}
        animate={{ opacity: 1, scale: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { duration: 0.75, delay: 0.75 },
          scale: { duration: 0.75, delay: 0.75 },
          y: { duration: 6.5, repeat: Infinity, ease: "easeInOut" }
        }}
      >
        <span className="lead-icon">
          <Target size={18} />
        </span>
        <div>
          <strong>Oportunidad ordenada</strong>
          <p>Clínica Norte · Prioridad alta</p>
        </div>
      </motion.div>
      <motion.div
        className="task-card glass-panel"
        initial={{ opacity: 0, scale: 0.92, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: [-4, 7, -4] }}
        transition={{
          opacity: { duration: 0.75, delay: 0.95 },
          scale: { duration: 0.75, delay: 0.95 },
          y: { duration: 7.6, repeat: Infinity, ease: "easeInOut" }
        }}
      >
        <MessagesSquare size={18} />
        <div>
          <strong>Respuesta enviada</strong>
          <p>Cliente notificado · CRM actualizado</p>
        </div>
      </motion.div>
      <motion.div
        className="automation-chip"
        animate={{ y: [-8, 8, -8] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <Network size={17} />
        Sistema conectado
      </motion.div>
      <motion.div
        className="signal-ring"
        animate={{ scale: [1, 1.12, 1], opacity: [0.45, 0.9, 0.45] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      />
    </motion.div>
  );
}

function Hero() {
  return (
    <section className="hero section" id="inicio">
      <motion.div className="hero-copy" initial="hidden" animate="show" variants={stagger}>
        <motion.div className="eyebrow" variants={fadeUp}>
          <Sparkles size={16} />
          IA aplicada a operación y ventas
        </motion.div>
        <motion.h1 variants={fadeUp}>Automatiza tu operación con inteligencia artificial</motion.h1>
        <motion.p className="hero-subtitle" variants={fadeUp}>
          Diseñamos sistemas a la medida que capturan prospectos, automatizan seguimiento, conectan herramientas y
          reducen trabajo manual en empresas con operación diaria.
        </motion.p>
        <motion.div className="hero-actions" variants={fadeUp}>
          <a className="btn btn-primary magnetic" href="#contacto">
            Solicitar diagnóstico
            <ArrowRight size={18} />
          </a>
          <a className="btn btn-ghost" href="#soluciones">
            Ver soluciones
            <ChevronRight size={18} />
          </a>
        </motion.div>
        <motion.p className="microcopy" variants={fadeUp}>
          Ventas · Seguimiento · WhatsApp · Instagram · Dashboards · Procesos internos
        </motion.p>
      </motion.div>
      <HeroVisual />
    </section>
  );
}

function Reveal({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.22 }}
      variants={{
        hidden: { opacity: 0, y: 32 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }
        }
      }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ eyebrow, title, text }) {
  return (
    <Reveal className="section-heading">
      {eyebrow && <span className="section-kicker">{eyebrow}</span>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </Reveal>
  );
}

const problems = [
  { icon: MessageCircle, title: "Canales saturados", text: "Ventas, atención y operación compiten por responder mensajes mientras se acumulan solicitudes importantes." },
  { icon: Clock3, title: "Seguimiento irregular", text: "Prospectos con intención real se enfrían porque no existe un proceso automático y visible para retomarlos." },
  { icon: Workflow, title: "Trabajo manual repetido", text: "Captura, recordatorios, reportes y asignaciones consumen horas que deberían estar en ventas o servicio." },
  { icon: Layers3, title: "Operación dispersa", text: "Datos repartidos entre WhatsApp, hojas, notas y conversaciones internas sin una fuente clara de control." }
];

function ProblemSection() {
  return (
    <section className="section problem-section">
      <BrandWatermark className="section-watermark left" />
      <SectionHeading eyebrow="Fricción operativa" title="Tu negocio no necesita más caos. Necesita sistemas." />
      <motion.div className="card-grid four" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.18 }} variants={stagger}>
        {problems.map((item) => (
          <motion.article className="feature-card pain-card" key={item.title} variants={fadeUp} whileHover={{ y: -8, scale: 1.015 }}>
            <item.icon size={24} />
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}

const solutions = [
  {
    icon: Bot,
    title: "Agentes de IA para operación comercial",
    text: "Atienden canales, capturan datos, califican solicitudes y escalan conversaciones importantes con contexto útil para tu equipo."
  },
  {
    icon: Zap,
    title: "Automatización de ventas",
    text: "Convierte conversaciones en oportunidades ordenadas, con estados, responsables, recordatorios y seguimiento automático."
  },
  {
    icon: BarChart3,
    title: "Dashboards internos",
    text: "Visualiza clientes, tareas, citas, pedidos, cotizaciones y métricas desde un panel hecho a la medida."
  },
  {
    icon: DatabaseZap,
    title: "Flujos operativos",
    text: "Conectamos formularios, bases de datos, mensajes, reportes y herramientas para que cada área trabaje con menos fricción."
  }
];

function SolutionsSection() {
  return (
    <section className="section solutions-section" id="soluciones">
      <BrandWatermark className="section-watermark right" />
      <SectionHeading
        eyebrow="Soluciones"
        title="Automatizaciones diseñadas para problemas reales"
        text="IA aplicada a negocio real: procesos medibles, datos ordenados y herramientas conectadas a la forma en que tu empresa ya opera."
      />
      <motion.div className="solution-list" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.16 }} variants={stagger}>
        {solutions.map((item, index) => (
          <motion.article className="solution-card" key={item.title} variants={fadeUp} whileHover={{ x: 8 }}>
            <div className="solution-number">0{index + 1}</div>
            <div className="solution-icon">
              <item.icon size={25} />
            </div>
            <div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}

const audiences = [
  "Clínicas y servicios con agenda",
  "Tiendas que venden por Instagram/WhatsApp",
  "Empresas que cotizan por mensaje",
  "Equipos comerciales",
  "Negocios con operación interna repetitiva"
];

function AudienceSection() {
  return (
    <section className="section audience-section" id="casos">
      <div className="split-layout">
        <SectionHeading
          eyebrow="Para quién es"
          title="Para negocios que ya tienen movimiento"
          text="Nod3 está pensado para empresas que ya venden, atienden clientes y coordinan procesos diarios, pero necesitan orden, velocidad y control."
        />
        <motion.div className="audience-grid" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={stagger}>
          {audiences.map((item) => (
            <motion.div className="audience-card" key={item} variants={fadeUp}>
              <ShieldCheck size={20} />
              <span>{item}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

const steps = [
  ["Diagnóstico", "Entendemos cómo vendes, atiendes y operas."],
  ["Mapa de automatización", "Detectamos dónde se pierde tiempo, dinero o seguimiento."],
  ["Implementación", "Construimos el flujo, agente o dashboard necesario."],
  ["Optimización", "Medimos, ajustamos y dejamos una base escalable."]
];

function ProcessSection() {
  return (
    <section className="section process-section" id="proceso">
      <SectionHeading eyebrow="Proceso" title="De caos operativo a sistema funcionando" />
      <div className="process-track">
        {steps.map(([title, text], index) => (
          <Reveal className="process-step" key={title} delay={index * 0.08}>
            <span className="step-index">{index + 1}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function IntermediateCTA() {
  return (
    <Reveal className="cta-band">
      <div>
        <span className="section-kicker">Diagnóstico</span>
        <h2>¿Quieres ver qué se puede automatizar en tu negocio?</h2>
        <p>Solicita un diagnóstico y te proponemos 2 o 3 automatizaciones concretas para ventas, seguimiento u operación interna.</p>
      </div>
      <a className="btn btn-primary" href="#contacto">
        Solicitar diagnóstico gratis
        <ArrowRight size={18} />
      </a>
    </Reveal>
  );
}

function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    whatsapp: "",
    industry: "",
    automationGoal: ""
  });
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: "idle", message: "" });

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "No se pudo enviar la solicitud.");
      }

      setStatus({ type: "success", message: data.message });
      setForm({ name: "", company: "", whatsapp: "", industry: "", automationGoal: "" });
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Ocurrió un error. Intenta de nuevo."
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="section contact-section" id="contacto">
      <div className="contact-layout">
        <Reveal className="contact-copy">
          <span className="section-kicker">Contacto</span>
          <h2>Hablemos de tu operación real</h2>
          <p>
            Cuéntanos dónde se pierde tiempo, seguimiento o control. Te responderemos con una lectura práctica, sin
            humo y con prioridades concretas para automatizar procesos reales.
          </p>
          <div className="contact-signals">
            <span>
              <Gauge size={18} />
              Operación
            </span>
            <span>
              <Instagram size={18} />
              Canales
            </span>
            <span>
              <LineChart size={18} />
              Control
            </span>
          </div>
        </Reveal>
        <Reveal className="contact-card">
          <form onSubmit={onSubmit}>
            <label>
              Nombre
              <input name="name" value={form.name} onChange={onChange} placeholder="Tu nombre" required />
            </label>
            <label>
              Empresa
              <input name="company" value={form.company} onChange={onChange} placeholder="Nombre de tu empresa" required />
            </label>
            <label>
              WhatsApp
              <input name="whatsapp" value={form.whatsapp} onChange={onChange} placeholder="+52 ..." required />
            </label>
            <label>
              Giro del negocio
              <input name="industry" value={form.industry} onChange={onChange} placeholder="Clínica, retail, servicios..." required />
            </label>
            <label className="full">
              ¿Qué quieres automatizar?
              <textarea
                name="automationGoal"
                value={form.automationGoal}
                onChange={onChange}
                placeholder="Ej. seguimiento de prospectos, agenda, cotizaciones, reportes..."
                rows="5"
                required
              />
            </label>
            <button className="btn btn-primary form-submit" type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Enviando..." : "Enviar solicitud"}
              <Send size={18} />
            </button>
            {status.message && <p className={`form-status ${status.type}`}>{status.message}</p>}
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div>
        <Logo />
        <p>Automatización e inteligencia artificial para negocios que quieren operar mejor.</p>
      </div>
      <div className="footer-links">
        {navItems.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </div>
      <small>Nod3 Studio © 2026</small>
    </footer>
  );
}

function App() {
  const scrollY = useMotionValue(0);
  const smoothY = useSpring(scrollY, { stiffness: 80, damping: 25 });
  const progress = useTransform(smoothY, [0, 3000], ["0%", "100%"]);

  useEffect(() => {
    const onScroll = () => scrollY.set(window.scrollY);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [scrollY]);

  const pageMeta = useMemo(() => ({ name: "Nod3 Studio" }), []);

  return (
    <main aria-label={pageMeta.name}>
      <AnimatedBackground />
      <motion.div className="scroll-progress" style={{ width: progress }} />
      <Header />
      <Hero />
      <ProblemSection />
      <SolutionsSection />
      <AudienceSection />
      <ProcessSection />
      <IntermediateCTA />
      <ContactSection />
      <Footer />
    </main>
  );
}

export default App;
