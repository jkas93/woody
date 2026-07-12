import React, { useState } from "react";
import ModalSumate from "./ModalSumate";
export default function Noticias() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitulo, setModalTitulo] = useState("Quiero Sumarme");

  const abrirModal = (titulo) => {
    setModalTitulo(titulo);
    setModalOpen(true);
  };

  return (
    <>
      <ModalSumate isOpen={modalOpen} onClose={() => setModalOpen(false)} titulo={modalTitulo} />
      <section id="noticias" className="overflow-x-clip bg-background py-12 sm:py-20">
      <div className="container mx-auto px-4 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-4 sm:items-end mb-6 sm:mb-8">
              <div>
                <div className="text-[10px] font-bold tracking-widest text-primary mb-2">
                  ÚLTIMAS NOTICIAS
                </div>
                <h3 className="font-display text-2xl sm:text-3xl md:text-4xl">
                  NOTICIAS <span className="text-primary">Y ACTUALIDAD</span>
                </h3>
              </div>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex items-center gap-1 text-xs font-bold tracking-wider text-primary hover:gap-2 transition-smooth"
              >
                VER TODAS LAS NOTICIAS{" "}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-chevron-right w-4 h-4"
                >
                  <path d="m9 18 6-6-6-6"></path>
                </svg>
              </a>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 sm:gap-5">
              <article className="min-w-0 rounded-lg border bg-card text-card-foreground shadow-card transition-smooth hover:-translate-y-1 hover:shadow-elegant overflow-hidden border-border group">
                <div className="aspect-video overflow-hidden bg-muted">
                  <img
                    src="/assets/news-1-CoYsveSB.webp"
                    alt="Perla Espinoza presentó su plan de gobierno 2026 – 2031"
                    loading="lazy"
                    decoding="async"
                    width="640"
                    height="360"
                    className="w-full h-full object-cover group-hover:scale-110 transition-smooth"
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-2 text-[11px] font-bold tracking-wider text-primary mb-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-calendar w-3 h-3"
                    >
                      <path d="M8 2v4"></path>
                      <path d="M16 2v4"></path>
                      <rect width="18" height="18" x="3" y="4" rx="2"></rect>
                      <path d="M3 10h18"></path>
                    </svg>{" "}
                    15 MAY 2026
                  </div>
                  <h4 className="font-display text-base leading-snug mb-2">
                    Perla Espinoza presentó su plan de gobierno 2026 – 2031
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    Conoce las principales propuestas para construir una La Molina con
                    orden, progreso y oportunidades.
                  </p>
                </div>
              </article>
              <article className="min-w-0 rounded-lg border bg-card text-card-foreground shadow-card transition-smooth hover:-translate-y-1 hover:shadow-elegant overflow-hidden border-border group">
                <div className="aspect-video overflow-hidden bg-muted">
                  <img
                    src="/assets/news-2-BwzteDLR.webp"
                    alt="Recorridos por La Molina: escuchando a nuestra gente"
                    loading="lazy"
                    decoding="async"
                    width="640"
                    height="360"
                    className="w-full h-full object-cover group-hover:scale-110 transition-smooth"
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-2 text-[11px] font-bold tracking-wider text-primary mb-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-calendar w-3 h-3"
                    >
                      <path d="M8 2v4"></path>
                      <path d="M16 2v4"></path>
                      <rect width="18" height="18" x="3" y="4" rx="2"></rect>
                      <path d="M3 10h18"></path>
                    </svg>{" "}
                    10 MAY 2026
                  </div>
                  <h4 className="font-display text-base leading-snug mb-2">
                    Recorridos por La Molina: escuchando a nuestra gente
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    Seguimos trabajando de la mano con los peruanos para
                    construir soluciones reales.
                  </p>
                </div>
              </article>
              <article className="min-w-0 rounded-lg border bg-card text-card-foreground shadow-card transition-smooth hover:-translate-y-1 hover:shadow-elegant overflow-hidden border-border group">
                <div className="aspect-video overflow-hidden bg-muted">
                  <img
                    src="/assets/news-3-CQNhgV_-.webp"
                    alt="Movimiento Molinense: trabajando por un mejor futuro"
                    loading="lazy"
                    decoding="async"
                    width="640"
                    height="360"
                    className="w-full h-full object-cover group-hover:scale-110 transition-smooth"
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-2 text-[11px] font-bold tracking-wider text-primary mb-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-calendar w-3 h-3"
                    >
                      <path d="M8 2v4"></path>
                      <path d="M16 2v4"></path>
                      <rect width="18" height="18" x="3" y="4" rx="2"></rect>
                      <path d="M3 10h18"></path>
                    </svg>{" "}
                    05 MAY 2026
                  </div>
                  <h4 className="font-display text-base leading-snug mb-2">
                    Movimiento Molinense: trabajando por un mejor futuro
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    Nuestro compromiso es contigo y con cada familia que quiere
                    un país mejor para sus hijos.
                  </p>
                </div>
              </article>
            </div>
          </div>
          <div id="unete" className="min-w-0 lg:col-span-5">
            <div className="relative w-full overflow-hidden rounded-2xl bg-gradient-cta p-5 text-white shadow-elegant sm:p-8">
              <div className="absolute -right-10 -bottom-10 w-60 h-60 rounded-full bg-white/10 blur-2xl"></div>
              <div className="relative">
                <div className="text-[10px] font-bold tracking-wider text-white/90 mb-3 truncate">
                  La Molina NECESITA DECISIONES FIRMES.
                </div>
                <h3 className="font-display text-3xl sm:text-4xl md:text-5xl leading-tight mb-6">
                  SÚMATE AL <br /> CAMBIO.
                </h3>
                <div className="mb-6 grid grid-cols-3 gap-2 text-center sm:mb-8 sm:gap-4">
                  <div>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-user-plus mx-auto mb-2 h-7 w-7 sm:h-8 sm:w-8"
                    >
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                      <circle cx="9" cy="7" r="4"></circle>
                      <line x1="19" x2="19" y1="8" y2="14"></line>
                      <line x1="22" x2="16" y1="11" y2="11"></line>
                    </svg>
                      <div className="text-[10px] sm:text-[11px] leading-tight sm:leading-normal font-black tracking-wide sm:tracking-wider">
                        SÉ <br /> VOLUNTARIO
                      </div>
                    <div className="text-[10px] text-white/80 mt-1">
                      Únete al equipo
                    </div>
                  </div>
                  <div>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-share2 mx-auto mb-2 h-7 w-7 sm:h-8 sm:w-8"
                    >
                      <circle cx="18" cy="5" r="3"></circle>
                      <circle cx="6" cy="12" r="3"></circle>
                      <circle cx="18" cy="19" r="3"></circle>
                      <line x1="8.59" x2="15.42" y1="13.51" y2="17.49"></line>
                      <line x1="15.41" x2="8.59" y1="6.51" y2="10.49"></line>
                    </svg>
                      <div className="text-[10px] sm:text-[11px] leading-tight sm:leading-normal font-black tracking-wide sm:tracking-wider mt-1 sm:mt-0">
                        COMPARTE <br /> EL MENSAJE
                      </div>
                    <div className="text-[10px] text-white/80 mt-1">
                      Ayúdanos a crecer
                    </div>
                  </div>
                  <div>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-heart mx-auto mb-2 h-7 w-7 sm:h-8 sm:w-8"
                    >
                      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
                    </svg>
                      <div className="text-[10px] sm:text-[11px] leading-tight sm:leading-normal font-black tracking-wide sm:tracking-wider mt-1 sm:mt-0">
                        DEFIENDE EL <br /> FUTURO
                      </div>
                    <div className="text-[10px] text-white/80 mt-1">
                      Juntos lo lograremos
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    className="inline-flex items-center justify-center gap-2 font-bold uppercase tracking-wide transition-smooth bg-primary text-primary-foreground hover:bg-primary-deep h-14 rounded-md px-8 text-base w-full"
                    type="button"
                    onClick={() => abrirModal("Quiero Sumarme")}
                  >
                    QUIERO SUMARME
                  </button>
                  <button
                    className="inline-flex items-center justify-center gap-2 font-bold uppercase tracking-wide transition-smooth h-14 rounded-md px-8 text-base w-full bg-primary text-primary-foreground hover:bg-primary-deep"
                    type="button"
                    onClick={() => abrirModal("Donar a la Campaña")}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-heart fill-current"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>{" "}
                    DONAR
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-14 border-t border-border pt-12 sm:mt-20 sm:pt-16">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div>
              <div className="text-[10px] font-bold tracking-widest text-primary mb-2">
                REVISTA OFICIAL DE MOVIMIENTO MOLINENSE
              </div>
              <h3 className="font-display text-3xl md:text-4xl">
                VOCES <span className="text-secondary">MOLINENSES</span>
              </h3>
              <p className="text-sm md:text-base text-muted-foreground mt-3 max-w-2xl">
                Nuestras actividades oficiales donde podrás conocer todo lo que sucede
                en La Molina: análisis políticos, propuestas, entrevistas y
                la voz de nuestros líderes.
              </p>
            </div>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 font-bold uppercase tracking-wide transition-smooth bg-primary text-primary-foreground hover:bg-primary-deep h-12 sm:h-14 rounded-md px-5 sm:px-8 text-sm sm:text-base shrink-0"
            >
              Ver todas las ediciones{" "}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-arrow-right"
              >
                <path d="M5 12h14"></path>
                <path d="m12 5 7 7-7 7"></path>
              </svg>
            </a>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-5">
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <div className="aspect-[729/1024] rounded-lg overflow-hidden shadow-card bg-muted ring-1 ring-border group-hover:ring-primary group-hover:shadow-elegant transition-smooth">
                <img
                  src="/assets/voces-molinenses-edicion-1.webp"
                  alt="Revista Voces Naranjas N° 18 — Agosto 2025"
                  loading="lazy"
                  decoding="async"
                  width="300"
                  height="421"
                  className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                />
              </div>
              <div className="mt-3">
                <div className="font-display font-black text-sm md:text-base text-primary">
                  N° 18
                </div>
                <div className="text-xs text-muted-foreground">Agosto 2025</div>
              </div>
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <div className="aspect-[729/1024] rounded-lg overflow-hidden shadow-card bg-muted ring-1 ring-border group-hover:ring-primary group-hover:shadow-elegant transition-smooth">
                <img
                  src="/assets/voces-molinenses-edicion-2.webp"
                  alt="Revista Voces Naranjas N° 17 — Junio 2025"
                  loading="lazy"
                  decoding="async"
                  width="300"
                  height="421"
                  className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                />
              </div>
              <div className="mt-3">
                <div className="font-display font-black text-sm md:text-base text-primary">
                  N° 17
                </div>
                <div className="text-xs text-muted-foreground">Junio 2025</div>
              </div>
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <div className="aspect-[729/1024] rounded-lg overflow-hidden shadow-card bg-muted ring-1 ring-border group-hover:ring-primary group-hover:shadow-elegant transition-smooth">
                <img
                  src="/assets/voces-molinenses-edicion-3.webp"
                  alt="Revista Voces Naranjas N° 16 — Abril 2025"
                  loading="lazy"
                  decoding="async"
                  width="300"
                  height="421"
                  className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                />
              </div>
              <div className="mt-3">
                <div className="font-display font-black text-sm md:text-base text-primary">
                  N° 16
                </div>
                <div className="text-xs text-muted-foreground">Abril 2025</div>
              </div>
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <div className="aspect-[729/1024] rounded-lg overflow-hidden shadow-card bg-muted ring-1 ring-border group-hover:ring-primary group-hover:shadow-elegant transition-smooth">
                <img
                  src="/assets/voces-molinenses-edicion-4.webp"
                  alt="Revista Voces Naranjas N° 15 — Marzo 2025"
                  loading="lazy"
                  decoding="async"
                  width="300"
                  height="421"
                  className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                />
              </div>
              <div className="mt-3">
                <div className="font-display font-black text-sm md:text-base text-primary">
                  N° 15
                </div>
                <div className="text-xs text-muted-foreground">Marzo 2025</div>
              </div>
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <div className="aspect-[729/1024] rounded-lg overflow-hidden shadow-card bg-muted ring-1 ring-border group-hover:ring-primary group-hover:shadow-elegant transition-smooth">
                <img
                  src="/assets/voces-molinenses-edicion-5.webp"
                  alt="Revista Voces Naranjas N° 14 — Enero 2025"
                  loading="lazy"
                  decoding="async"
                  width="300"
                  height="421"
                  className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                />
              </div>
              <div className="mt-3">
                <div className="font-display font-black text-sm md:text-base text-primary">
                  N° 14
                </div>
                <div className="text-xs text-muted-foreground">Enero 2025</div>
              </div>
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <div className="aspect-[729/1024] rounded-lg overflow-hidden shadow-card bg-muted ring-1 ring-border group-hover:ring-primary group-hover:shadow-elegant transition-smooth">
                <img
                  src="/assets/voces-molinenses-edicion-6.webp"
                  alt="Revista Voces Naranjas N° 13 — Diciembre 2024"
                  loading="lazy"
                  decoding="async"
                  width="300"
                  height="421"
                  className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                />
              </div>
              <div className="mt-3">
                <div className="font-display font-black text-sm md:text-base text-primary">
                  N° 13
                </div>
                <div className="text-xs text-muted-foreground">
                  Diciembre 2024
                </div>
              </div>
            </a>
          </div>
        </div>
          <div className="mt-14 border-t border-border pt-12 sm:mt-20 sm:pt-16">
          <div className="text-center mb-12">
              <div className="text-[10px] font-bold tracking-widest text-primary mb-2">
                LEGADO POSITIVO
              </div>
            <h3 className="font-display text-3xl md:text-4xl mb-4">
              HECHOS QUE <span className="text-secondary">TRANSFORMARON</span> LA MOLINA
            </h3>
            <p className="text-sm md:text-base text-muted-foreground max-w-3xl mx-auto">
              La trayectoria de Perla Espinoza y su equipo de gestión municipal
              han dejado obras y políticas que cambiaron la calidad de vida
              vecinal. Estos son algunos de los hitos y propuestas más
              destacados para La Molina.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
            <article className="min-w-0 rounded-lg border bg-card text-card-foreground p-5 shadow-card transition-smooth hover:-translate-y-1 hover:shadow-elegant border-border group sm:p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-smooth">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-trending-up w-6 h-6 text-primary group-hover:text-primary-foreground"
                  >
                    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline>
                    <polyline points="16 7 22 7 22 13"></polyline>
                  </svg>
                </div>
                <span className="text-[10px] font-black tracking-widest text-primary bg-primary/10 px-2 py-1 rounded">
                  ECONOMÍA
                </span>
              </div>
              <h4 className="font-display text-lg mb-2 leading-tight">
                Estabilización económica
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Se controló la hiperinflación que en 1990 alcanzó más de 7,000%
                anual y se sentaron las bases del modelo económico que ha
                permitido el crecimiento sostenido dLa Molina durante décadas.
              </p>
            </article>
            <article className="min-w-0 rounded-lg border bg-card text-card-foreground p-5 shadow-card transition-smooth hover:-translate-y-1 hover:shadow-elegant border-border group sm:p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-smooth">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-shield w-6 h-6 text-primary group-hover:text-primary-foreground"
                  >
                    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path>
                  </svg>
                </div>
                <span className="text-[10px] font-black tracking-widest text-primary bg-primary/10 px-2 py-1 rounded">
                  SEGURIDAD
                </span>
              </div>
              <h4 className="font-display text-lg mb-2 leading-tight">
                Pacificación nacional
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Captura de Abimael Guzmán (1992) y desarticulación de Sendero
                Luminoso y el MRTA, devolviendo la paz a millones de peruanos
                tras años de terrorismo.
              </p>
            </article>
            <article className="min-w-0 rounded-lg border bg-card text-card-foreground p-5 shadow-card transition-smooth hover:-translate-y-1 hover:shadow-elegant border-border group sm:p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-smooth">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-building2 w-6 h-6 text-primary group-hover:text-primary-foreground"
                  >
                    <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"></path>
                    <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"></path>
                    <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"></path>
                    <path d="M10 6h4"></path>
                    <path d="M10 10h4"></path>
                    <path d="M10 14h4"></path>
                    <path d="M10 18h4"></path>
                  </svg>
                </div>
                <span className="text-[10px] font-black tracking-widest text-primary bg-primary/10 px-2 py-1 rounded">
                  OBRAS
                </span>
              </div>
              <h4 className="font-display text-lg mb-2 leading-tight">
                Infraestructura para La Molina profundo
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Más de 3,000 colegios construidos, electrificación rural, postas
                médicas, carreteras y agua potable que llegaron por primera vez
                a comunidades alejadas.
              </p>
            </article>
            <article className="min-w-0 rounded-lg border bg-card text-card-foreground p-5 shadow-card transition-smooth hover:-translate-y-1 hover:shadow-elegant border-border group sm:p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-smooth">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-graduation-cap w-6 h-6 text-primary group-hover:text-primary-foreground"
                  >
                    <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"></path>
                    <path d="M22 10v6"></path>
                    <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"></path>
                  </svg>
                </div>
                <span className="text-[10px] font-black tracking-widest text-primary bg-primary/10 px-2 py-1 rounded">
                  SOCIAL
                </span>
              </div>
              <h4 className="font-display text-lg mb-2 leading-tight">
                Programas sociales emblemáticos
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Vaso de Leche, Wawa Wasi, FONCODES y desayunos escolares
                atendieron a millones de niños y familias en situación de
                pobreza.
              </p>
            </article>
            <article className="min-w-0 rounded-lg border bg-card text-card-foreground p-5 shadow-card transition-smooth hover:-translate-y-1 hover:shadow-elegant border-border group sm:p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-smooth">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-handshake w-6 h-6 text-primary group-hover:text-primary-foreground"
                  >
                    <path d="m11 17 2 2a1 1 0 1 0 3-3"></path>
                    <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"></path>
                    <path d="m21 3 1 11h-2"></path>
                    <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"></path>
                    <path d="M3 4h8"></path>
                  </svg>
                </div>
                <span className="text-[10px] font-black tracking-widest text-primary bg-primary/10 px-2 py-1 rounded">
                  DIPLOMACIA
                </span>
              </div>
              <h4 className="font-display text-lg mb-2 leading-tight">
                Paz con Ecuador (1998)
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Firma del Acta de Brasilia que cerró definitivamente más de 170
                años de conflictos limítrofes y abrió una era de integración con
                nuestro vecino del norte.
              </p>
            </article>
            <article className="min-w-0 rounded-lg border bg-card text-card-foreground p-5 shadow-card transition-smooth hover:-translate-y-1 hover:shadow-elegant border-border group sm:p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-smooth">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-award w-6 h-6 text-primary group-hover:text-primary-foreground"
                  >
                    <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"></path>
                    <circle cx="12" cy="8" r="6"></circle>
                  </svg>
                </div>
                <span className="text-[10px] font-black tracking-widest text-primary bg-primary/10 px-2 py-1 rounded">
                  RELACIONES
                </span>
              </div>
              <h4 className="font-display text-lg mb-2 leading-tight">
                Reinserción internacional dLa Molina
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Retorno del país al sistema financiero mundial, atracción de
                inversión extranjera y posicionamiento dLa Molina como destino
                confiable para los negocios.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
