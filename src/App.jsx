import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { Routes, Route, Link } from 'react-router-dom';
import { SpeedInsights } from '@vercel/speed-insights/react';
import {
  GitBranch,
  Mail,
  ExternalLink,
  ChevronDown,
  Monitor,
  Cpu,
  Layers,
  ArrowRight, 
  GraduationCap,
  BookOpen,
  BrainCircuit,
  Award, 
  UserRound
} from "lucide-react";

// --- Imágenes ---
import perfilImg from "./assets/profile.jpeg";
import DiccionarioMusicaProject from "./pages/diccionario.jsx";
import ChatbotNLPProject from "./pages/chatbot.jsx";
import DailyFitMobileProject from "./pages/dailyfitmobile.jsx"; 
import PortadaDiccionario from "./assets/portada_diccionario.png";
import PortadaChatbot from "./assets/portada_chatbot.png";
import PortadaDailyFit from "./assets/dailyfit/portada.png";

// --- Components ---

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      const target = e.target;
      setIsPointer(window.getComputedStyle(target).cursor === 'pointer');
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 w-8 h-8 rounded-full border-2 border-white pointer-events-none z-[9999] mix-blend-difference hidden md:block"
      animate={{
        x: position.x - 16,
        y: position.y - 16,
        scale: isPointer ? 2.5 : 1,
        backgroundColor: isPointer ? "rgba(255, 255, 255, 1)" : "rgba(255, 255, 255, 0)"
      }}
      transition={{ type: 'spring', damping: 25, stiffness: 250, mass: 0.5 }}
    />
  );
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled ? 'py-4 bg-black/60 backdrop-blur-xl border-b border-white/10' : 'py-8 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="text-xl font-bold tracking-tighter hover:opacity-70 transition-opacity cursor-pointer">
          DAVID <span className="text-zinc-500">DEV</span>
        </div>
        <div className="hidden md:flex gap-10 text-sm font-medium tracking-widest uppercase">
          {['Inicio', 'Sobre Mí', 'Estudios', 'Proyectos', 'Experiencia', 'Contacto'].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} className="hover:text-zinc-400 transition-colors">
              {item}
            </a>
          ))}
        </div>
        <a href="#contacto" className="hidden md:inline-block">
          <button className="px-5 py-2 border border-white/20 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300">
            Hablemos
          </button>
        </a>
      </div>
    </motion.nav>
  );
};

// --- INICIO ---
const Hero = () => {
  return (
    <section id="inicio" className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background Animated Gradient */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] animate-pulse delay-700" />
      </div>

      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="text-xs md:text-sm font-bold tracking-[0.3em] uppercase text-zinc-500 mb-6 block">
            Ingeniería informática & Inteligencia Artificial
          </span>
          <h1 className="text-6xl md:text-9xl font-black tracking-tighter mb-8 leading-none">
            DAVID <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-400 to-zinc-700">
              PÉREZ-SEVILLA
            </span>
          </h1>
          <p className="max-w-xl mx-auto text-zinc-400 text-lg md:text-xl leading-relaxed mb-10">
            Construyo soluciones digitales con enfoque en desarrollo web e innovación tecnológica.
            Apasionado por la programación, la IA y el aprendizaje continuo.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <a href="#proyectos" className="group relative px-8 py-4 bg-white text-black font-bold rounded-full overflow-hidden transition-all inline-block">
              <span className="relative z-10">Explorar Proyectos</span>
              <motion.div className="absolute inset-0 bg-zinc-200 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </a>
            <a href="/cv.pdf" download className="px-8 py-4 border border-white/20 text-white font-bold rounded-full hover:bg-white/5 transition-all">
                Descargar CV 
              </a>
          </div>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-zinc-500 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <ChevronDown size={16} />
      </motion.div>
    </section>
  );
};

// --- SOBRE MÍ ---
const Skills = () => {
  const categories = [
    {
      name: "Frontend",
      icon: <Monitor size={24} />,
      items: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "GSAP", "Three.js"]
    },
    {
      name: "Backend",
      icon: <Cpu size={24} />,
      items: ["Node.js", "PostgreSQL", "Firebase", "GraphQL", "Python", "Rust"]
    },
   /* {
      name: "Tools",
      icon: <Layers size={24} />,
      items: ["Figma", "Docker", "Git", "Vercel", "AWS", "Jira"]
    } */
  ];

  return (
    <section id="sobre-mí" className="py-32 px-6 bg-zinc-950">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 border border-white/10 shadow-2xl">
              <img 
                src={perfilImg} 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 p-8 bg-white text-black rounded-2xl hidden md:block shadow-xl">
              <span className="text-5xl font-black block">03+</span>
              <span className="text-xs font-bold uppercase tracking-widest opacity-60">Años de Exp.</span>
            </div>
          </motion.div>

          <div>
            <span className="text-zinc-500 font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Sobre Mí</span>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8 leading-tight">
              CONÓCEME MEJOR
            </h2>
            <p className="text-zinc-400 text-lg mb-12 leading-relaxed">
              Soy {" "} <strong>Ingeniero Informático</strong> con un {" "} 
              <strong>Máster en Inteligencia Artificial</strong>, 
              enfocado en el desarrollo de aplicaciones web inteligentes y la 
              optimización de procesos mediante {" "} <strong>DevOps</strong>. Mi formación 
              técnica me permite cubrir desde el análisis y despliegue de software en entornos 
              productivos hasta la implementación de soluciones avanzadas de 
              Computer Vision y OCR.
            </p>

            <p className="text-zinc-400 text-lg mb-12 leading-relaxed">
              Cuento con experiencia sólida en el {" "} <strong>backend con Python</strong>, 
              donde desarrollo herramientas para la mejora continua de flujos de trabajo y 
              la digitalización masiva de datos. Mi enfoque principal es unir la robustez de 
              la ingeniería de software con la potencia de los modelos de IA para crear productos 
              digitales escalables y eficientes.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {categories.map((cat, i) => (
                <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-white/20 transition-all group">
                  <div className="text-zinc-500 group-hover:text-white transition-colors mb-4">
                    {cat.icon}
                  </div>
                  <h4 className="font-bold mb-4 uppercase tracking-widest text-sm">{cat.name}</h4>
                  <div className="flex flex-wrap gap-2">
                    {cat.items.map(item => (
                      <span key={item} className="text-[10px] text-zinc-500 font-bold uppercase border border-zinc-800 px-2 py-1 rounded">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- ESTUDIOS ---
const Education = () => {
  const studies = [
    {
      period: "2019 — 2023",
      title: "Grado en Ingeniería Informática",
      center: "Universidad de La Rioja",
      description:
        "Formación técnica en desarrollo de software, bases de datos, arquitectura de sistemas, programación y fundamentos de ingeniería informática.",
      icon: <GraduationCap size={24} />,
      tags: ["Software", "Bases de datos", "Programación", "Sistemas"]
    },
    {
      period: "2023 — 2024",
      title: "Máster en Inteligencia Artificial",
      center: "Universidad Internacional de Valencia",
      description:
        "Especialización en inteligencia artificial, machine learning, procesamiento de datos y desarrollo de soluciones inteligentes aplicadas a problemas reales.",
      icon: <GraduationCap size={24} />,
      tags: ["IA", "Machine Learning", "NLP", "Datos"]
    }, 
    {
      period: "2025 — Actualidad",
      title: "Curso de DevOps",
      center: "Tokio School",
      description:
        "Formación práctica en DevOps, cubriendo integración continua, despliegue automatizado, gestión de infraestructuras y optimización de flujos de trabajo para entornos productivos modernos.",
      icon: <GraduationCap size={24} />,
      tags: ["DevOps", "Integración continua", "Despliegue automatizado", "Infraestructuras"]
    }
  ];

  return (
    <section id="estudios" className="py-32 px-6 bg-black border-y border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <span className="text-zinc-500 font-bold tracking-[0.3em] uppercase text-xs mb-4 block">
              Formación académica
            </span>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter">
              MIS <br /> ESTUDIOS
            </h2>
          </div>
          <p className="max-w-lg text-zinc-400 text-lg leading-relaxed">
            Una base sólida en ingeniería informática complementada con especialización en inteligencia artificial,
            orientada al desarrollo de soluciones tecnológicas modernas, escalables e inteligentes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {studies.map((study, index) => (
            <motion.div
              key={study.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.12 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-950 p-8 hover:border-white/25 transition-all duration-500"
            >
              <div className="absolute -top-20 -right-20 w-60 h-60 bg-white/5 rounded-full blur-[80px] group-hover:bg-white/10 transition-all duration-500" />

              <div className="relative z-10">
                <div className="flex items-start justify-between gap-6 mb-10">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-zinc-400 group-hover:text-white transition-colors">
                    {study.icon}
                  </div>
                  <span className="text-xs font-bold uppercase tracking-[0.25em] text-zinc-500">
                    {study.period}
                  </span>
                </div>

                <h3 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">
                  {study.title}
                </h3>

                <div className="flex items-center gap-2 text-zinc-500 font-bold uppercase tracking-[0.2em] text-xs mb-6">
                  <BookOpen size={14} />
                  {study.center}
                </div>

                <p className="text-zinc-400 leading-relaxed mb-8">
                  {study.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {study.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full border border-white/10 bg-white/[0.03] text-[10px] uppercase tracking-widest font-bold text-zinc-500"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/*}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mt-8 rounded-3xl border border-white/10 bg-white/[0.03] p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
        >
          <div>
            <div className="flex items-center gap-3 mb-4 text-zinc-500 font-bold uppercase tracking-[0.3em] text-xs">
              <Award size={18} />
              Enfoque profesional
            </div>
            <p className="text-2xl md:text-3xl font-medium leading-tight text-zinc-300">
              Formación orientada a unir ingeniería de software, desarrollo web e inteligencia artificial
              para crear productos digitales útiles y eficientes.
            </p>
          </div>
        </motion.div>
        */}
      </div>
    </section>
  );
};

// --- PROYECTOS ---
const ProjectCard = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group relative aspect-[4/5] md:aspect-[16/10] overflow-hidden rounded-2xl bg-zinc-900 border border-white/5"
    >
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-700 group-hover:scale-110 group-hover:brightness-30"
        style={{ backgroundImage: `url(${project.image})` }}
      />
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors duration-500" />
      
      <div className="absolute inset-0 p-8 flex flex-col justify-end opacity-0 translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
        <div className="flex gap-2 mb-4">
          {project.tags.map(tag => (
            <span key={tag} className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-[10px] uppercase tracking-widest font-bold">
              {tag}
            </span>
          ))}
        </div>
        <h3 className="text-3xl md:text-4xl font-bold mb-2 transition-transform duration-500 group-hover:translate-x-2">
          {project.title}
        </h3>
        <p className="text-zinc-400 max-w-md mb-6 transition-opacity duration-500 opacity-0 group-hover:opacity-100">
          {project.description}
        </p>
        <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
          <Link to={`/${project.site}`} className="flex items-center gap-2 text-sm font-bold border-b border-white pb-1">
            Ver Información <ExternalLink size={14} />
          </Link>
          {/*<a href="#" className="flex items-center gap-2 text-sm font-bold border-b border-white/30 pb-1 hover:border-white transition-colors">
            Github <GitBranch size={14} />
          </a>*/}
        </div>
      </div>
    </motion.div>
  );
};  

const Portfolio = () => {
  const projects = [
    {
      title: "Aplicación Web de Consulta y Edición de Diccionario Técnico de la Música",
      description: "Plataforma web desarrollada para digitalizar y preservar un diccionario histórico de música mediante técnicas de extracción automática de texto, procesamiento de datos y búsqueda inteligente.",
      tags: ["Python", "HTML", "CSS", "JavaScript", "MySQL", "Bootstrap"],
      image: PortadaDiccionario,
      site: "diccionario"
    },
    {
      title: "Chatbot NLP para Consulta Inteligente del Diccionario Técnico de la Música",
      description: "Sistema conversacional basado en NLP e IA capaz de responder preguntas musicales mediante procesamiento de lenguaje natural y clasificación de intenciones.",
      tags: ["Python", "TensorFlow", "Keras", "NLTK", "Flask", "MySQL"],
      image: PortadaChatbot, 
      site: "chatbot"
    },
    {
      title: "DailyFit — Aplicación Móvil de Salud y Fitness",
      description: "Aplicación Android desarrollada para mejorar hábitos saludables mediante seguimiento físico, rutinas, estadísticas y funcionalidades móviles inteligentes.",
      tags: ["Kotlin", "Android Studio", "Firebase", "XML"],
      image: PortadaDailyFit, 
      site: "dailyfit"
    }
  ];

  return (
    <section id="proyectos" className="py-32 px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <span className="text-zinc-500 font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Trabajos Seleccionados</span>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter">PROYECTOS <br/> DESTACADOS</h2>
          </div>
          <p className="max-w-lg text-zinc-400 text-lg leading-relaxed">
            Proyectos que reflejan mi pasión por la tecnología, el desarrollo de software y la innovación.
            Cada uno representa una oportunidad para aprender, experimentar y construir soluciones reales.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <ProjectCard key={idx} project={project} index={idx} /> 
          ))}
        </div>
      </div>
    </section>
  );
};

const Experience = () => {
  const items = [
    {
      role: 'Analista Informático',
      company: 'Eroski SC',
      period: '2024 - Presente',
      details: 'Realizo el análisis detallado del correcto funcionamiento del nuevo software, identificando y documentando posibles anomalías. Diseño y preparo el proceso de instalación y despliegue (deployment) para minimizar riesgos y asegurar una transición fluida a entornos productivos.'
    },
    {
      role: 'Técnico informático',
      company: 'Grupo Elastorsa',
      period: 'Enero 2024 - Julio 2024',
      details: 'Mantenimiento informático integral que incluyó la administración de sistemas ERP y la configuración de infraestructura de red. Contribución directa a la eficiencia operativa mediante la programación de scripts y el desarrollo de un Workbench para la mejora continua de flujos de trabajo internos.'
    },
    {
      role: 'Investigador',
      company: 'Universidad de La Rioja',
      period: '2023 - 2025',
      details: 'Digitalización Masiva de diccionario antiguo con enfoque en la preservación cultural. Implementación de OCR avanzado y desarrollo de algoritmos de post-procesamiento (análisis y filtrado) para maximizar la precisión de la transcripción. Resultado: Creación de una plataforma web con consulta dinámica para acceso eficiente.'
    }
  ];

  return (
    <section id="experiencia" className="py-32 px-6 bg-zinc-950">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <span className="text-zinc-500 font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Trayectoria</span>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">MI VIDA LABORAL</h2>
          <p className="max-w-2xl text-zinc-400 mt-4">Experiencias seleccionadas que muestran mi enfoque en ingeniería, datos e inteligencia artificial aplicados a productos reales.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((it, i) => (
            <div key={i} className="p-6 rounded-2xl bg-white/[0.03] border border-white/5 transition-all hover:border-white/20">
              <div className="text-zinc-400 text-sm uppercase tracking-widest mb-2">{it.period}</div>
              <h3 className="text-xl font-bold mb-1">{it.role}</h3>
              <div className="text-zinc-500 text-sm mb-4">{it.company}</div>
              <p className="text-zinc-400 text-sm">{it.details}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- CONTACTO ---
const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = `Propuesta desde portafolio - ${name || 'Contacto'}`;
    const body = `Nombre: ${name}\nEmail: ${email}\n\nMensaje:\n${message}`;
    const mailto = `mailto:davidper2100@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  };

  return (
    <section id="contacto" className="py-32 px-6 bg-black relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-6xl md:text-9xl font-black tracking-tighter mb-6">HABLEMOS.</h2>
          <p className="text-zinc-500 text-xl tracking-widest uppercase font-bold">¿Tienes un proyecto en mente?</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="space-y-12">
            <div>
              <h3 className="text-zinc-500 font-bold uppercase tracking-widest text-xs mb-6">Información</h3>
              <p className="text-2xl font-medium">davidper2100@gmail.com</p>
              <p className="text-2xl font-medium">+34 679707088</p>
            </div>
            <div>
              <h3 className="text-zinc-500 font-bold uppercase tracking-widest text-xs mb-6">Redes</h3>
              <div className="flex gap-6">
                <a href="https://github.com/davidper10" target="_blank" rel="noopener noreferrer" className="p-4 rounded-full border border-white/10 hover:bg-white hover:text-black transition-all">
                  <GitBranch size={20} />
                </a>
                <a href="mailto:davidper2100@gmail.com" className="p-4 rounded-full border border-white/10 hover:bg-white hover:text-black transition-all">
                  <Mail size={20} />
                </a>
                <a href="https://www.instagram.com/davidper10" target="_blank" rel="noopener noreferrer" className="p-4 rounded-full border border-white/10 hover:bg-white hover:text-black transition-all">
                  <UserRound size={20} />
                </a>
              </div>
            </div>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                type="text"
                placeholder="Nombre"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="bg-transparent border-b border-white/20 py-4 focus:border-white outline-none transition-all w-full"
              />
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-transparent border-b border-white/20 py-4 focus:border-white outline-none transition-all w-full"
              />
            </div>
            <textarea
              placeholder="Tu mensaje"
              rows="4"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="bg-transparent border-b border-white/20 py-4 focus:border-white outline-none transition-all w-full resize-none"
            />
            <button
              type="submit"
              className="flex items-center gap-3 px-10 py-5 bg-white text-black font-black rounded-full hover:scale-105 transition-transform group"
            >
              Enviar Propuesta
              <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

// --- FOOTER ---
const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/5 bg-black px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-zinc-500 text-xs font-bold uppercase tracking-[0.2em]">
        <p>© 2024 DAVID PEREZ-SEVILLA. ALL RIGHTS RESERVED.</p>
        <div className="flex gap-10">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
        <p>BUILD WITH NEXT.JS & MOTION</p>
      </div>
    </footer>
  );
};

const Loader = ({ onFinished }) => {
  useEffect(() => {
    const timer = setTimeout(() => onFinished(), 2500);
    return () => clearTimeout(timer);
  }, [onFinished]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -100 }}
      transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center p-6 text-center"
    >
      <div className="overflow-hidden">
        <motion.div
          initial={{ y: 50 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-2xl font-black tracking-[0.5em] mb-4"
        >
          DAVID PÉREZ-SEVILLA
        </motion.div>
      </div>
      <div className="w-32 h-[1px] bg-white/10 relative">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 2, ease: "easeInOut" }}
          className="absolute inset-0 bg-white"
        />
      </div>
    </motion.div>
  );
};

// --- Main App ---
export default function App() {
  const [loading, setLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <div className="bg-black text-white selection:bg-white selection:text-black font-sans antialiased">
              <AnimatePresence>
                {loading && <Loader onFinished={() => setLoading(false)} />}
              </AnimatePresence>

              {!loading && (
                <>
                  <CustomCursor />
                  
                  {/* Progress Bar */}
                  <motion.div
                    className="fixed top-0 left-0 right-0 h-[2px] bg-white z-[60] origin-left"
                    style={{ scaleX }}
                  />

                  <Navbar />
                  
                  <main>
                    <Hero />
                    <Skills />
                    <Education />
                    <Portfolio />
                    <Experience />
                    
                    {/* Featured Quote Section 
                    <section className="py-40 bg-zinc-950 border-y border-white/5 overflow-hidden">
                       <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                        className="max-w-4xl mx-auto px-6 text-center"
                      >
                        <h2 className="text-4xl md:text-6xl font-medium italic leading-tight text-zinc-300">
                          El diseño no es solo lo que se ve, <span className="text-white font-bold not-italic">es cómo se siente</span> al interactuar con él.
                        </h2>
                      </motion.div>
                    </section>
                    */}
                    <Contact />
                  </main>

                  <Footer />
                </>
              )}
            </div>
          }
        />
        <Route path="/diccionario" element={<DiccionarioMusicaProject />} />
        <Route path="/chatbot" element={<ChatbotNLPProject />} />
        <Route path="/dailyfit" element={<DailyFitMobileProject />} />
      </Routes>
      <SpeedInsights />
    </>  
  );
}
