import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import {
  Activity,
  BarChart3,
  Bell,
  CalendarCheck,
  Dumbbell,
  Flame,
  Footprints,
  HeartPulse,
  Smartphone,
  Timer,
  Utensils,
  Database,
  Code2,
  Sparkles,
  ExternalLink,
  GitBranch,
  ArrowLeft,
  Layers,
  Workflow,
  ShieldCheck,
  Gauge,
  LineChart,
} from "lucide-react";

// Sustituye estas imágenes por capturas reales del proyecto
// Recomendación de nombres en /assets/projects/dailyfit/
import heroDailyFit from "../assets/dailyfit/portada.png";
import homeImg from "../assets/dailyfit/pagina_inicio.png";
import statsImg from "../assets/dailyfit/pagina_estadisticas.png";
import exercisesImg from "../assets/dailyfit/cronometro.png";
import reminderImg from "../assets/dailyfit/pasos.png";

const technologies = [
  "Android Studio",
  "Kotlin",
  "XML",
  "Firebase",
  "Google Auth",
  "Charts Library",
  "Sensor API",
  "Notifications",
  "Material Design",
  "Mobile UI",
];

const highlights = [
  {
    icon: <Smartphone size={22} />,
    title: "Aplicación móvil nativa",
    text: "Desarrollada en Android Studio con Kotlin y pantallas XML, orientada a una experiencia móvil clara y sencilla.",
  },
  {
    icon: <HeartPulse size={22} />,
    title: "Seguimiento físico",
    text: "Registro de peso, altura, IMC y objetivos personales para visualizar la evolución del usuario de forma gráfica.",
  },
  {
    icon: <Dumbbell size={22} />,
    title: "Ejercicios y rutinas",
    text: "Sección dedicada a consultar ejercicios, rutinas y test físicos con resultados orientativos sobre el estado físico.",
  },
  {
    icon: <Bell size={22} />,
    title: "Recordatorios y pasos",
    text: "Notificaciones para entrenar y contador de pasos con distancia recorrida y progreso hacia el objetivo diario.",
  },
];

const gallery = [
  {
    title: "Pantalla principal",
    text: "Menú central desde el que se accede a estadísticas, dietas, ejercicios, cronómetro, pasos, datos físicos y recordatorios.",
    image: homeImg,
    icon: <Layers size={18} />,
  },
  {
    title: "Estadísticas físicas",
    text: "Vista gráfica del progreso del usuario, incluyendo peso, altura, IMC y objetivos personales registrados.",
    image: statsImg,
    icon: <LineChart size={18} />,
  },
  {
    title: "Ejercicios y test físicos",
    text: "Pantallas para explorar rutinas, consultar ejercicios y realizar pruebas físicas con evaluación de resultados.",
    image: exercisesImg,
    icon: <Dumbbell size={18} />,
  },
  {
    title: "Recordatorios y pasos",
    text: "Funcionalidades móviles como notificaciones programadas, cronómetro y contador de pasos mediante sensores.",
    image: reminderImg,
    icon: <Bell size={18} />,
  },
];

const pipeline = [
  "Registro de usuario",
  "Datos físicos",
  "Firebase",
  "Cálculo de IMC",
  "Gráficas de progreso",
  "Rutinas y dietas",
  "Notificaciones y sensores",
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
        className="h-full w-full object-contain opacity-100 transition-all duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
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

export default function DailyFitMobileProject() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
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
          <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-emerald-600/20 blur-[130px]" />
          <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-lime-500/20 blur-[130px]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0,rgba(0,0,0,0.88)_70%)]" />
        </div>

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <a
              href="/"
              className="mb-10 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-zinc-500 transition-colors hover:text-white"
            >
              <ArrowLeft size={14} /> Volver a proyectos
            </a>

            <span className="mb-5 block text-xs font-bold uppercase tracking-[0.35em] text-zinc-500">
              Android Studio · Kotlin · Firebase · Salud & Fitness
            </span>

            <h1 className="mb-8 text-5xl font-black leading-none tracking-tighter md:text-7xl xl:text-8xl">
              DAILYFIT <br />
              <span className="bg-gradient-to-r from-white via-zinc-400 to-zinc-700 bg-clip-text text-transparent">
                MOBILE FITNESS APP
              </span>
            </h1>

            <p className="mb-8 max-w-2xl text-lg leading-relaxed text-zinc-400 md:text-xl">
              Aplicación móvil desarrollada para ayudar al usuario a mejorar su estilo de vida mediante seguimiento físico, rutinas de ejercicio, dietas, estadísticas y recordatorios personalizados.
            </p>

            <p className="mb-10 max-w-2xl text-base leading-relaxed text-zinc-500">
              El proyecto combina una interfaz móvil nativa con almacenamiento en Firebase, autenticación, gráficas de progreso, sensores del dispositivo y notificaciones para construir una experiencia fitness sencilla, guiada y completa.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href="#galeria"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-black uppercase tracking-widest text-black transition-transform hover:scale-105"
              >
                Ver pantallas
                <ExternalLink size={16} className="transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#arquitectura"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-white/20 px-8 py-4 text-sm font-black uppercase tracking-widest text-white transition-all hover:bg-white/5"
              >
                Flujo técnico
                <Workflow size={16} />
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
                src={heroDailyFit}
                alt="Captura principal de DailyFit"
                className="h-full w-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-black/50 px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-zinc-300 backdrop-blur-md">
                  <Sparkles size={14} /> Hero recomendado
                </div>
                <p className="max-w-md text-sm leading-relaxed text-zinc-300">
                  Usa aquí una composición con varias pantallas móviles: login, menú principal, estadísticas y contador de pasos.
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
              UNA APP PARA CENTRALIZAR HÁBITOS, EJERCICIO Y PROGRESO FÍSICO
            </h2>
          </div>

          <div className="space-y-6 text-lg leading-relaxed text-zinc-400">
            <p>
              <strong className="text-white">DailyFit</strong> es una aplicación móvil orientada a personas que quieren mejorar su estilo de vida de forma sencilla, rápida y guiada.
            </p>
            <p>
              La app permite registrar datos físicos, consultar dietas, realizar rutinas y test físicos, visualizar estadísticas, configurar recordatorios y controlar la actividad diaria mediante contador de pasos.
            </p>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-black px-6 py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <ProjectStat value="10" label="Módulos funcionales" />
          <ProjectStat value="Kotlin" label="Lenguaje principal" />
          <ProjectStat value="Firebase" label="Base de datos" />
          <ProjectStat value="Native" label="Android app" />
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
              TODO LO NECESARIO PARA SEGUIR UNA RUTINA SALUDABLE
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item, index) => (
              <FeatureCard key={item.title} item={item} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* MÓDULOS */}
      <section className="bg-black px-6 pb-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
          {[
            { icon: <BarChart3 size={22} />, title: "Estadísticas", text: "Peso, altura, IMC y objetivos en formato gráfico." },
            { icon: <Utensils size={22} />, title: "Dietas", text: "Planes orientados a ganar o bajar peso." },
            { icon: <Timer size={22} />, title: "Cronómetro", text: "Herramienta integrada para controlar entrenamientos." },
            { icon: <Footprints size={22} />, title: "Pasos", text: "Contador con distancia y progreso diario." },
            { icon: <CalendarCheck size={22} />, title: "Recordatorio", text: "Avisos mediante notificación para realizar ejercicio." },
          ].map((item, index) => (
            <FeatureCard key={item.title} item={item} index={index} />
          ))}
        </div>
      </section>

      {/* ARQUITECTURA */}
      <section id="arquitectura" className="overflow-hidden border-y border-white/5 bg-zinc-950 px-6 py-32">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75 }}
            viewport={{ once: true }}
          >
            <span className="mb-4 block text-xs font-bold uppercase tracking-[0.3em] text-zinc-500">
              Flujo técnico
            </span>
            <h2 className="mb-8 text-4xl font-bold tracking-tighter md:text-6xl">
              DATOS DEL USUARIO, FIREBASE, GRÁFICAS Y FUNCIONES NATIVAS
            </h2>
            <div className="space-y-6 text-lg leading-relaxed text-zinc-400">
              <p>
                La aplicación permite al usuario registrarse, guardar sus datos físicos y consultarlos posteriormente en forma de estadísticas visuales.
              </p>
              <p>
                Además, integra funcionalidades propias del entorno móvil, como sensores para el contador de pasos y notificaciones programadas para recordar la actividad física.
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
              {pipeline.map((step, index) => (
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

      {/* TÉCNICAS */}
      <section className="bg-black px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="mb-4 block text-xs font-bold uppercase tracking-[0.3em] text-zinc-500">
                Implementación técnica
              </span>
              <h2 className="text-4xl font-bold tracking-tighter md:text-6xl">ANDROID & MOBILE FEATURES</h2>
            </div>
            <p className="max-w-xl text-zinc-400">
              El proyecto combina desarrollo nativo Android, persistencia de datos en la nube y funcionalidades móviles como sensores, gráficas y notificaciones.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: <Database size={22} />,
                title: "Firebase",
                text: "Almacenamiento de usuarios y datos físicos para consultar y actualizar el progreso en la aplicación.",
              },
              {
                icon: <Gauge size={22} />,
                title: "Sensor de pasos",
                text: "Uso del sensor del dispositivo y sus eventos para calcular pasos, distancia y porcentaje del objetivo diario.",
              },
              {
                icon: <ShieldCheck size={22} />,
                title: "Notificaciones",
                text: "Recordatorios personalizados para avisar al usuario a la hora elegida y reforzar la constancia.",
              },
            ].map((item, index) => (
              <FeatureCard key={item.title} item={item} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* TECNOLOGÍAS */}
      <section id="tecnologias" className="border-y border-white/5 bg-zinc-950 px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="mb-4 block text-xs font-bold uppercase tracking-[0.3em] text-zinc-500">
                Stack utilizado
              </span>
              <h2 className="text-4xl font-bold tracking-tighter md:text-6xl">TECNOLOGÍAS</h2>
            </div>
            <p className="max-w-xl text-zinc-400">
              Herramientas y componentes utilizados para desarrollar una app móvil nativa con persistencia, autenticación y funcionalidades de salud.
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
      <section id="galeria" className="bg-black px-6 py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 max-w-3xl">
            <span className="mb-4 block text-xs font-bold uppercase tracking-[0.3em] text-zinc-500">
              Imágenes recomendadas
            </span>
            <h2 className="text-4xl font-bold tracking-tighter md:text-6xl">
              CÓMO PRESENTARLO EN EL PORTFOLIO
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-zinc-400">
              Para mostrar el proyecto de forma atractiva, combina mockups de móvil con las pantallas clave: login, menú principal, estadísticas, ejercicios, recordatorio y contador de pasos.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {gallery.map((item, index) => (
              <GalleryCard key={item.title} item={item} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* CIERRE */}
      <section className="relative overflow-hidden bg-zinc-950 px-6 py-36 text-center">
        <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 blur-[140px]" />
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative z-10 mx-auto max-w-4xl"
        >
          <h2 className="mb-8 text-4xl font-medium italic leading-tight text-zinc-300 md:text-6xl">
            “Una experiencia móvil para convertir hábitos saludables en acciones simples, medibles y constantes.”
          </h2>
          <p className="mx-auto max-w-2xl text-zinc-500">
            Este proyecto demuestra desarrollo Android nativo, diseño de interfaces móviles, integración con Firebase y uso de funcionalidades del dispositivo para crear una aplicación práctica orientada al bienestar.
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
    </main>
  );
}
