import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import {
  MessageSquareText,
  BrainCircuit,
  Database,
  FileJson,
  Code2,
  Bot,
  Network,
  Layers,
  Sparkles,
  ExternalLink,
  GitBranch,
  ArrowLeft,
  Cpu,
  SearchCheck,
  MessagesSquare,
  Workflow,
} from "lucide-react";

// Sustituye estas imágenes por capturas reales del proyecto
// Recomendación de nombres en /assets/projects/chatbot-nlp/
import heroChatbot from "../assets/chatbot/interfaz_ordenador.png";
import arquitecturaImg from "../assets/chatbot/arquitectura.png";
import chatbotDesktopImg from "../assets/chatbot/interfaz_ordenador.png";
import chatbotMobileImg from "../assets/chatbot/interfaz_móvil.png";
import modeloImg from "../assets/chatbot/training.png";

const technologies = [
  "Python",
  "NLP",
  "NLTK",
  "Keras",
  "TensorFlow",
  "NumPy",
  "JSON",
  "Streamlit",
  "Flask",
  "MySQL",
  "XAMPP",
  "Figma",
];

const highlights = [
  {
    icon: <MessageSquareText size={22} />,
    title: "Question Answering",
    text: "Chatbot capaz de responder preguntas sobre términos musicales, definiciones, idiomas y relaciones conceptuales.",
  },
  {
    icon: <BrainCircuit size={22} />,
    title: "Modelo NLP",
    text: "Procesamiento de lenguaje natural mediante tokenización, lematización, bolsa de palabras y clasificación de intenciones.",
  },
  {
    icon: <FileJson size={22} />,
    title: "Base de conocimiento JSON",
    text: "Transformación de datos estructurados del diccionario en intents entrenables para el sistema conversacional.",
  },
  {
    icon: <Bot size={22} />,
    title: "Interfaz conversacional",
    text: "Experiencia de chat clara, responsiva y organizada mediante burbujas de conversación y respuestas en tiempo real.",
  },
];

const gallery = [
  {
    title: "Arquitectura NLP",
    text: "Diagrama recomendado para mostrar el flujo desde la entrada del usuario hasta la respuesta generada por el modelo.",
    image: arquitecturaImg,
    icon: <Workflow size={18} />,
  },
  {
    title: "Interfaz desktop",
    text: "Captura principal del chatbot funcionando en pantalla completa con mensajes diferenciados por usuario y asistente.",
    image: chatbotDesktopImg,
    icon: <MessagesSquare size={18} />,
  },
  {
    title: "Versión responsive",
    text: "Vista móvil para demostrar adaptación a distintos tamaños de pantalla y experiencia de uso fluida.",
    image: chatbotMobileImg,
    icon: <Layers size={18} />,
  },
  {
    title: "Entrenamiento del modelo",
    text: "Visualización del pipeline de preparación de datos, entrenamiento y clasificación de intenciones.",
    image: modeloImg,
    icon: <Cpu size={18} />,
  },
];

const pipeline = [
  "Datos del diccionario",
  "Transformación a JSON",
  "Limpieza y tokenización",
  "Bolsa de palabras",
  "Entrenamiento Keras",
  "Predicción de intención",
  "Respuesta del chatbot",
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
        /*className="h-full w-full object-cover opacity-80 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"*/
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
      <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/10 bg-black/50 px-4 py-2 text-xs font-bold uppercase tracking-widest text-white backdrop-blur-md">
        {item.icon}
        Imagen recomendada
      </div>
    </div>
    <div className="p-7">
      <h3 className="mb-3 text-2xl font-bold tracking-tight">{item.title}</h3>
      <p className="text-sm leading-relaxed text-zinc-400">{item.text}</p>
    </div>
  </motion.article>
);

export default function ChatbotNLPProject() {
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
          <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-orange-600/20 blur-[130px]" />
          <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-purple-600/20 blur-[130px]" />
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
              Inteligencia Artificial · NLP · Chatbot · Question Answering
            </span>

            <h1 className="mb-8 text-5xl font-black leading-none tracking-tighter md:text-7xl xl:text-8xl">
              CHATBOT NLP <br />
              <span className="bg-gradient-to-r from-white via-zinc-400 to-zinc-700 bg-clip-text text-transparent">
                PARA CONSULTA MUSICAL
              </span>
            </h1>

            <p className="mb-8 max-w-2xl text-lg leading-relaxed text-zinc-400 md:text-xl">
              Sistema conversacional basado en Procesamiento de Lenguaje Natural para responder preguntas sobre el Diccionario Técnico de la Música y facilitar el acceso a conocimiento musical especializado.
            </p>

            <p className="mb-10 max-w-2xl text-base leading-relaxed text-zinc-500">
              El proyecto amplía una plataforma de consulta existente incorporando una capa inteligente capaz de interpretar preguntas, clasificar intenciones y generar respuestas claras en una interfaz de chat moderna.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href="#galeria"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-black uppercase tracking-widest text-black transition-transform hover:scale-105"
              >
                Ver interfaz
                <ExternalLink size={16} className="transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#arquitectura"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-white/20 px-8 py-4 text-sm font-black uppercase tracking-widest text-white transition-all hover:bg-white/5"
              >
                Arquitectura
                <Network size={16} />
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
                src={heroChatbot}
                alt="Captura principal del chatbot NLP"
                className="h-full w-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-black/50 px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-zinc-300 backdrop-blur-md">
                  <Sparkles size={14} /> Hero recomendado
                </div>
                <p className="max-w-md text-sm leading-relaxed text-zinc-300">
                  Usa aquí una captura del chat o un mockup oscuro con burbujas de conversación y respuesta del asistente.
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
              UNA CAPA CONVERSACIONAL PARA EXPLORAR CONOCIMIENTO MUSICAL
            </h2>
          </div>

          <div className="space-y-6 text-lg leading-relaxed text-zinc-400">
            <p>
              Este proyecto desarrolla un <strong className="text-white">chatbot especializado en música</strong> capaz de responder preguntas en lenguaje natural sobre términos del diccionario, definiciones, idiomas, aclaraciones y elementos relacionados.
            </p>
            <p>
              La solución combina preparación de datos, estructuración en JSON, técnicas NLP y un modelo de red neuronal para clasificar intenciones y devolver respuestas útiles mediante una interfaz conversacional sencilla.
            </p>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-black px-6 py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <ProjectStat value="NLP" label="Procesamiento del lenguaje" />
          <ProjectStat value="JSON" label="Base de conocimiento" />
          <ProjectStat value="2" label="Modelos comparados" />
          <ProjectStat value="QA" label="Question answering" />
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
              DE UNA CONSULTA CLÁSICA A UNA EXPERIENCIA CONVERSACIONAL
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item, index) => (
              <FeatureCard key={item.title} item={item} index={index} />
            ))}
          </div>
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
              Arquitectura del sistema
            </span>
            <h2 className="mb-8 text-4xl font-bold tracking-tighter md:text-6xl">
              FLUJO DE DATOS, MODELO NLP Y RESPUESTA EN TIEMPO REAL
            </h2>
            <div className="space-y-6 text-lg leading-relaxed text-zinc-400">
              <p>
                El sistema parte de datos estructurados del diccionario, los transforma en un archivo JSON de intenciones y respuestas, y los utiliza como base para entrenar un modelo de clasificación.
              </p>
              <p>
                Cuando el usuario formula una pregunta, el chatbot limpia y tokeniza el texto, genera una representación mediante bolsa de palabras, predice la intención más probable y devuelve una respuesta asociada.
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
                Técnicas aplicadas
              </span>
              <h2 className="text-4xl font-bold tracking-tighter md:text-6xl">NLP & MACHINE LEARNING</h2>
            </div>
            <p className="max-w-xl text-zinc-400">
              El proyecto se apoya en técnicas clásicas de procesamiento de lenguaje y clasificación supervisada para construir una experiencia conversacional especializada.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: <SearchCheck size={22} />,
                title: "Tokenización y lematización",
                text: "Normalización de las preguntas del usuario para reducir variaciones lingüísticas y mejorar la clasificación.",
              },
              {
                icon: <Database size={22} />,
                title: "Bag of Words",
                text: "Conversión del texto en vectores binarios para representar la presencia de palabras del vocabulario del modelo.",
              },
              {
                icon: <BrainCircuit size={22} />,
                title: "Red neuronal",
                text: "Modelo secuencial con capas densas, activaciones ReLU y softmax para clasificar la intención de cada consulta.",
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
              Herramientas orientadas al entrenamiento del modelo, tratamiento de lenguaje natural, gestión de datos y creación de la interfaz conversacional.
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
              Para que el proyecto sea fácil de entender, combina una captura del chatbot, un diagrama de arquitectura y una visualización del flujo de entrenamiento.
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
            “Convertir un diccionario especializado en una experiencia de consulta natural, rápida e inteligente.”
          </h2>
          <p className="mx-auto max-w-2xl text-zinc-500">
            Este proyecto demuestra la integración de inteligencia artificial, procesamiento de lenguaje natural, preparación de datos y diseño de interfaz para crear una solución conversacional aplicada a un dominio específico.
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
