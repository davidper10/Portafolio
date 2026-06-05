import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import {
  Search,
  Database,
  FileText,
  Settings,
  Layers,
  Code2,
  ExternalLink,
  GitBranch,
  ArrowLeft,
  Sparkles,
  BookOpen,
  ShieldCheck,
  MousePointerClick,
} from "lucide-react";

// Sustituye estas imágenes por capturas reales del proyecto
// Recomendación de nombres en /assets/projects/diccionario/
import heroDiccionario from "../assets/diccionario/inicio.png";
import buscadorImg from "../assets/diccionario/buscador.png";
import letrasImg from "../assets/diccionario/letras.png";
import adminImg from "../assets/diccionario/modificar.png";
import arquitecturaImg from "../assets/diccionario/arquitectura.png";

const technologies = [
  "Python",
  "Flask",
  "HTML",
  "CSS",
  "JavaScript",
  "MySQL",
  "XAMPP",
  "PyPDF2",
  "Regex",
  "Bootstrap",
  "Figma",
];

const highlights = [
  {
    icon: <Search size={22} />,
    title: "Búsqueda inteligente",
    text: "Sistema de consulta con autocompletado, búsqueda por término, navegación alfabética y filtrado por clasificación.",
  },
  {
    icon: <FileText size={22} />,
    title: "Extracción automatizada",
    text: "Procesamiento de un diccionario antiguo mediante lectura de PDF, análisis de patrones y limpieza de texto.",
  },
  {
    icon: <Database size={22} />,
    title: "Modelo de datos relacional",
    text: "Diseño de una base de datos para organizar términos, definiciones, idiomas, clasificaciones y usuarios administradores.",
  },
  {
    icon: <Settings size={22} />,
    title: "Panel de administración",
    text: "Funcionalidades privadas para modificar términos, mantener el contenido y gestionar usuarios con permisos de edición.",
  },
];

const gallery = [
  {
    title: "Buscador con autocompletado",
    text: "Permite localizar términos musicales de forma rápida mediante sugerencias dinámicas mientras el usuario escribe.",
    image: buscadorImg,
    icon: <MousePointerClick size={18} />,
  },
  {
    title: "Navegación por letras",
    text: "Interfaz alfabética para explorar el diccionario de manera intuitiva y acceder rápidamente a cada término.",
    image: letrasImg,
    icon: <BookOpen size={18} />,
  },
  {
    title: "Gestión de contenido",
    text: "Zona privada para editar definiciones y actualizar la información almacenada en la base de datos.",
    image: adminImg,
    icon: <ShieldCheck size={18} />,
  },
  {
    title: "Proceso de extracción",
    text: "Pipeline de lectura, filtrado y estructuración de datos para transformar un documento físico en información consultable.",
    image: arquitecturaImg,
    icon: <Layers size={18} />,
  },
];

const ProjectStat = ({ value, label }) => (
  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm">
    <span className="block text-4xl font-black tracking-tighter text-white">{value}</span>
    <span className="mt-2 block text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-500">
      {label}
    </span>
  </div>
);

const FeatureCard = ({ item, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 35 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.55, delay: index * 0.08 }}
    viewport={{ once: true }}
    className="group rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.06]"
  >
    <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition-colors group-hover:text-white">
      {item.icon}
    </div>
    <h3 className="mb-3 text-xl font-bold tracking-tight text-white">{item.title}</h3>
    <p className="text-sm leading-relaxed text-zinc-400">{item.text}</p>
  </motion.div>
);

const GalleryCard = ({ item, index }) => (
  <motion.article
    initial={{ opacity: 0, y: 45 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.65, delay: index * 0.08 }}
    viewport={{ once: true }}
    className="group overflow-hidden rounded-3xl border border-white/10 bg-zinc-950"
  >
    <div className="relative aspect-[16/10] overflow-hidden bg-zinc-900">
      <img
        src={item.image}
        alt={item.title}
        className="h-full w-full object-cover opacity-80 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
      <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/10 bg-black/50 px-4 py-2 text-xs font-bold uppercase tracking-widest text-white backdrop-blur-md">
        {item.icon}
        Captura recomendada
      </div>
    </div>
    <div className="p-7">
      <h3 className="mb-3 text-2xl font-bold tracking-tight">{item.title}</h3>
      <p className="text-sm leading-relaxed text-zinc-400">{item.text}</p>
    </div>
  </motion.article>
);

export default function DiccionarioMusicaProject() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
      {/* Floating Back Button */}
      {scrolled && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="fixed top-6 left-6 z-50"
        >
          <Link
            to="/"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white transition-all hover:bg-white/20 hover:scale-110"
          >
            <ArrowLeft size={20} />
          </Link>
        </motion.div>
      )}

      {/* HERO */}
      <section className="relative flex min-h-screen items-center overflow-hidden px-6 py-32">
        <div className="absolute inset-0 z-0">
          <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-blue-600/20 blur-[130px]" />
          <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-purple-600/20 blur-[130px]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0,rgba(0,0,0,0.85)_70%)]" />
        </div>

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <a
              href="/#proyectos"
              className="mb-10 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-zinc-500 transition-colors hover:text-white"
            >
              <ArrowLeft size={14} /> Volver a proyectos
            </a>

            <span className="mb-5 block text-xs font-bold uppercase tracking-[0.35em] text-zinc-500">
              Full Stack · Procesamiento de datos · Patrimonio cultural
            </span>

            <h1 className="mb-8 text-5xl font-black leading-none tracking-tighter md:text-7xl xl:text-8xl">
              DICCIONARIO <br />
              <span className="bg-gradient-to-r from-white via-zinc-400 to-zinc-700 bg-clip-text text-transparent">
                TÉCNICO DE LA MÚSICA
              </span>
            </h1>

            <p className="mb-8 max-w-2xl text-lg leading-relaxed text-zinc-400 md:text-xl">
              Aplicación web creada para digitalizar, preservar y consultar un diccionario histórico de música mediante extracción automática de texto, procesamiento de datos y búsqueda inteligente.
            </p>

            <p className="mb-10 max-w-2xl text-base leading-relaxed text-zinc-500">
              El proyecto transforma una obra física de gran valor cultural en una plataforma accesible, estructurada y editable, combinando automatización con Python, diseño de base de datos y desarrollo web con Flask.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href="#galeria"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-black uppercase tracking-widest text-black transition-transform hover:scale-105"
              >
                Ver capturas
                <ExternalLink size={16} className="transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#tecnologias"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-white/20 px-8 py-4 text-sm font-black uppercase tracking-widest text-white transition-all hover:bg-white/5"
              >
                Stack técnico
                <Code2 size={16} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="relative"
          >
            <div className="absolute -inset-6 rounded-[2rem] bg-white/10 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-950 shadow-2xl">
              <img
                src={heroDiccionario}
                alt="Captura principal de la aplicación web del Diccionario Técnico de la Música"
                className="h-full w-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-black/50 px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-zinc-300 backdrop-blur-md">
                  <Sparkles size={14} /> Imagen principal recomendada
                </div>
                <p className="max-w-md text-sm leading-relaxed text-zinc-300">
                  Usa aquí una captura general del buscador o un mockup en portátil para mostrar rápidamente la interfaz final.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* RESUMEN */}
      <section className="border-y border-white/5 bg-zinc-950 px-6 py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <span className="mb-4 block text-xs font-bold uppercase tracking-[0.3em] text-zinc-500">
              Resumen del proyecto
            </span>
            <h2 className="text-4xl font-bold tracking-tighter md:text-6xl">
              PRESERVAR CONOCIMIENTO A TRAVÉS DE SOFTWARE
            </h2>
          </div>

          <div className="space-y-6 text-lg leading-relaxed text-zinc-400">
            <p>
              Este proyecto nace con el objetivo de conservar y hacer accesible el contenido del <strong className="text-white">Diccionario Técnico de la Música</strong>, una obra de valor cultural cuya consulta en formato físico resultaba limitada.
            </p>
            <p>
              Para lograrlo, desarrollé una solución completa que automatiza la extracción de términos desde documentos digitalizados, los estructura en una base de datos y los presenta en una aplicación web clara, rápida y fácil de utilizar.
            </p>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-black px-6 py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <ProjectStat value="300h" label="Dedicación estimada" />
          <ProjectStat value="3" label="Sistemas de búsqueda" />
          <ProjectStat value="4" label="Tablas principales" />
          <ProjectStat value="Full" label="Proyecto end-to-end" />
        </div>
      </section>

      {/* FUNCIONALIDADES */}
      <section className="bg-black px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 max-w-3xl">
            <span className="mb-4 block text-xs font-bold uppercase tracking-[0.3em] text-zinc-500">
              Funcionalidades principales
            </span>
            <h2 className="text-4xl font-bold tracking-tighter md:text-6xl">
              DE UN DOCUMENTO ANTIGUO A UNA EXPERIENCIA DIGITAL
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item, index) => (
              <FeatureCard key={item.title} item={item} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* RETO TÉCNICO */}
      <section className="overflow-hidden border-y border-white/5 bg-zinc-950 px-6 py-32">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75 }}
            viewport={{ once: true }}
          >
            <span className="mb-4 block text-xs font-bold uppercase tracking-[0.3em] text-zinc-500">
              Reto técnico
            </span>
            <h2 className="mb-8 text-4xl font-bold tracking-tighter md:text-6xl">
              EXTRACCIÓN, LIMPIEZA Y ESTRUCTURACIÓN DE DATOS
            </h2>
            <div className="space-y-6 text-lg leading-relaxed text-zinc-400">
              <p>
                El mayor desafío fue trabajar con un diccionario antiguo, con estructuras irregulares, términos en distintos formatos y errores propios del proceso de digitalización.
              </p>
              <p>
                Para resolverlo, desarrollé un proceso híbrido basado en lectura de PDF, detección de palabras en negrita, expresiones regulares y validación de patrones. De esta forma, el sistema podía distinguir términos, definiciones, idiomas, aclaraciones y relaciones entre conceptos.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-white/10 bg-black p-6"
          >
            <div className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-zinc-500">
              <Code2 size={16} /> Pipeline simplificado
            </div>
            <div className="space-y-4">
              {[
                "PDF digitalizado",
                "Extracción de texto con Python",
                "Detección de términos y patrones",
                "Limpieza y normalización",
                "Inserción en MySQL",
                "Consulta desde Flask",
                "Interfaz web para usuarios",
              ].map((step, index) => (
                <div key={step} className="flex items-center gap-4 rounded-2xl border border-white/5 bg-white/[0.03] p-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-xs font-black text-black">
                    {index + 1}
                  </span>
                  <span className="text-sm font-bold uppercase tracking-widest text-zinc-300">{step}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* TECNOLOGÍAS */}
      <section id="tecnologias" className="bg-black px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="mb-4 block text-xs font-bold uppercase tracking-[0.3em] text-zinc-500">
                Stack utilizado
              </span>
              <h2 className="text-4xl font-bold tracking-tighter md:text-6xl">TECNOLOGÍAS</h2>
            </div>
            <p className="max-w-xl text-zinc-400">
              Un stack orientado a automatización, gestión de datos y desarrollo web con una interfaz sencilla y funcional.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-xs font-bold uppercase tracking-[0.2em] text-zinc-300 transition-all hover:border-white/30 hover:bg-white/10 hover:text-white"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* GALERÍA */}
      <section id="galeria" className="bg-zinc-950 px-6 py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 max-w-3xl">
            <span className="mb-4 block text-xs font-bold uppercase tracking-[0.3em] text-zinc-500">
              Imágenes recomendadas
            </span>
            <h2 className="text-4xl font-bold tracking-tighter md:text-6xl">
              CÓMO PRESENTARLO EN EL PORTFOLIO
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-zinc-400">
              Para que el proyecto se entienda de forma visual, incluye una captura principal en formato mockup y una galería con las funcionalidades clave.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {gallery.map((item, index) => (
              <GalleryCard key={item.title} item={item} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* CIERRE */}{/*}
      <section className="relative overflow-hidden bg-black px-6 py-36 text-center">
        <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 blur-[140px]" />
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative z-10 mx-auto max-w-4xl"
        >
          <h2 className="mb-8 text-4xl font-medium italic leading-tight text-zinc-300 md:text-6xl">
            “Transformar información histórica en una herramienta digital útil, accesible y mantenible.”
          </h2>
          <p className="mx-auto max-w-2xl text-zinc-500">
            Este proyecto demuestra capacidad para abordar problemas reales desde el análisis inicial hasta el desarrollo de una solución completa, combinando automatización, backend, base de datos e interfaz web.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="#"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-black uppercase tracking-widest text-black transition-transform hover:scale-105"
            >
              Ver proyecto <ExternalLink size={16} />
            </a>
            <a
              href="#"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-8 py-4 text-sm font-black uppercase tracking-widest text-white transition-all hover:bg-white/5"
            >
              Github <GitBranch size={16} />
            </a>
          </div>
        </motion.div>
      </section>
      */}
    </main>
  );
}
