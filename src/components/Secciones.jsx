import React from "react";

export default function Secciones() {
  return (
    <>
      <section
        id="jovenes"
        className="relative py-20 overflow-hidden bg-secondary text-white"
      >
        <div className="absolute inset-0">
          <img
            src="./assets/jovenes-ea1gqzX9.webp"
            alt="Jóvenes simpatizantes de Movimiento Molinense"
            loading="lazy"
            width="1280"
            height="896"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/80 to-secondary/40"></div>
        </div>
        <div className="container mx-auto relative z-10 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-1 w-12 bg-primary"></div>
              <span className="text-primary font-bold tracking-[0.3em] text-sm">
                JUVENTUD MOVIMIENTO MOLINENSE
              </span>
            </div>
            <h3 className="font-display font-black text-4xl md:text-5xl lg:text-6xl leading-tight mb-5">
              LOS <span className="text-primary">JÓVENES</span> SON EL{" "}
              <br className="hidden md:block" /> FUTURO DLa Molina
            </h3>
            <p className="text-lg text-white/85 mb-4 max-w-2xl">
              En Movimiento Molinense creemos que ningún cambio real es posible sin la
              energía, el talento y el compromiso de nuestra juventud.
            </p>
            <p className="text-base text-white/85 mb-8 max-w-2xl leading-relaxed">
              Por eso impulsamos a las nuevas generaciones a tomar un rol
              protagónico: en la política, en el emprendimiento, en la educación
              y en cada espacio donde se construya La Molina que merecemos.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              <div className="flex gap-3 bg-white/10 border border-white/20 rounded-lg p-4 hover:bg-white/15 hover:border-primary/60 transition-smooth">
                <div className="shrink-0 w-10 h-10 rounded-md bg-primary/25 flex items-center justify-center">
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
                    className="lucide lucide-graduation-cap w-5 h-5 text-primary"
                  >
                    <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"></path>
                    <path d="M22 10v6"></path>
                    <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"></path>
                  </svg>
                </div>
                <div>
                  <div className="font-bold text-sm mb-1 text-white">
                    Educación de calidad
                  </div>
                  <div className="text-xs text-white/85 leading-relaxed">
                    Becas, capacitación técnica y modernización de universidades
                    públicas.
                  </div>
                </div>
              </div>
              <div className="flex gap-3 bg-white/10 border border-white/20 rounded-lg p-4 hover:bg-white/15 hover:border-primary/60 transition-smooth">
                <div className="shrink-0 w-10 h-10 rounded-md bg-primary/25 flex items-center justify-center">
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
                    className="lucide lucide-rocket w-5 h-5 text-primary"
                  >
                    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path>
                    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path>
                    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"></path>
                    <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path>
                  </svg>
                </div>
                <div>
                  <div className="font-bold text-sm mb-1 text-white">
                    Empleo y emprendimiento
                  </div>
                  <div className="text-xs text-white/85 leading-relaxed">
                    Primer empleo formal, créditos y apoyo a jóvenes
                    emprendedores.
                  </div>
                </div>
              </div>
              <div className="flex gap-3 bg-white/10 border border-white/20 rounded-lg p-4 hover:bg-white/15 hover:border-primary/60 transition-smooth">
                <div className="shrink-0 w-10 h-10 rounded-md bg-primary/25 flex items-center justify-center">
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
                    className="lucide lucide-megaphone w-5 h-5 text-primary"
                  >
                    <path d="m3 11 18-5v12L3 14v-3z"></path>
                    <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"></path>
                  </svg>
                </div>
                <div>
                  <div className="font-bold text-sm mb-1 text-white">
                    Voz política
                  </div>
                  <div className="text-xs text-white/85 leading-relaxed">
                    Participación real de los jóvenes en las decisiones del
                    país.
                  </div>
                </div>
              </div>
              <div className="flex gap-3 bg-white/10 border border-white/20 rounded-lg p-4 hover:bg-white/15 hover:border-primary/60 transition-smooth">
                <div className="shrink-0 w-10 h-10 rounded-md bg-primary/25 flex items-center justify-center">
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
                    className="lucide lucide-sparkles w-5 h-5 text-primary"
                  >
                    <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"></path>
                    <path d="M20 3v4"></path>
                    <path d="M22 5h-4"></path>
                    <path d="M4 17v2"></path>
                    <path d="M5 18H3"></path>
                  </svg>
                </div>
                <div>
                  <div className="font-bold text-sm mb-1 text-white">
                    Innovación y tecnología
                  </div>
                  <div className="text-xs text-white/85 leading-relaxed">
                    Conectividad, formación digital y oportunidades en la nueva
                    economía.
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-bold uppercase tracking-wide ring-offset-background transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 bg-gradient-cta text-white shadow-elegant hover:scale-[1.03] hover:shadow-glow h-14 rounded-md px-8 text-base"
                type="button"
                aria-haspopup="dialog"
                aria-expanded="false"
                aria-controls="radix-:rd:"
                data-state="closed"
              >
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
                  className="lucide lucide-user-plus"
                >
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <line x1="19" x2="19" y1="8" y2="14"></line>
                  <line x1="22" x2="16" y1="11" y2="11"></line>
                </svg>{" "}
                Sé voluntario joven
              </button>
              <a
                href="#propuestas"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-bold uppercase tracking-wide ring-offset-background transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 border-2 border-white text-white bg-white/5 backdrop-blur-sm hover:bg-white hover:text-secondary h-14 rounded-md px-8 text-base"
              >
                Ver propuestas para jóvenes
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-lg shadow-sm bg-gradient-cta border-0 text-white p-8 shadow-elegant">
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
                className="lucide lucide-users w-10 h-10 mb-4"
              >
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
              <div className="text-xs font-bold tracking-[0.25em] mb-2 text-white/90">
                JUVENTUD EN ACCIÓN
              </div>
              <h4 className="font-display text-2xl mb-6">
                3 razones para sumarte hoy
              </h4>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <div className="shrink-0 w-7 h-7 rounded-full bg-white/20 flex items-center justify-center font-black text-sm">
                    1
                  </div>
                  <span className="text-sm text-white/95 leading-relaxed">
                    Forma parte de una red nacional de líderes jóvenes en cada
                    región dLa Molina.
                  </span>
                </li>
                <li className="flex gap-3">
                  <div className="shrink-0 w-7 h-7 rounded-full bg-white/20 flex items-center justify-center font-black text-sm">
                    2
                  </div>
                  <span className="text-sm text-white/95 leading-relaxed">
                    Capacítate gratis en política, comunicación, gestión pública
                    y liderazgo.
                  </span>
                </li>
                <li className="flex gap-3">
                  <div className="shrink-0 w-7 h-7 rounded-full bg-white/20 flex items-center justify-center font-black text-sm">
                    3
                  </div>
                  <span className="text-sm text-white/95 leading-relaxed">
                    Construye el cambio que tu generación merece: oportunidades,
                    futuro y libertad.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section id="noticias" className="py-20 bg-background">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7">
              <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
                <div>
                  <div className="text-xs font-bold tracking-[0.25em] text-primary mb-2">
                    ÚLTIMAS NOTICIAS
                  </div>
                  <h3 className="font-display text-3xl md:text-4xl">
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
              <div className="grid sm:grid-cols-3 gap-5">
                <div className="rounded-lg border bg-card text-card-foreground shadow-sm overflow-hidden border-border shadow-card transition-smooth hover:shadow-elegant hover:-translate-y-1 group">
                  <div className="aspect-video overflow-hidden bg-muted">
                    <img
                      src="./assets/news-1-CoYsveSB.webp"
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
                      Conoce las principales propuestas para construir una La Molina
                      con orden, progreso y oportunidades.
                    </p>
                  </div>
                </div>
                <div className="rounded-lg border bg-card text-card-foreground shadow-sm overflow-hidden border-border shadow-card transition-smooth hover:shadow-elegant hover:-translate-y-1 group">
                  <div className="aspect-video overflow-hidden bg-muted">
                    <img
                      src="./assets/news-2-BwzteDLR.webp"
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
                </div>
                <div className="rounded-lg border bg-card text-card-foreground shadow-sm overflow-hidden border-border shadow-card transition-smooth hover:shadow-elegant hover:-translate-y-1 group">
                  <div className="aspect-video overflow-hidden bg-muted">
                    <img
                      src="./assets/news-3-CQNhgV_-.webp"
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
                      Nuestro compromiso es contigo y con cada familia que
                      quiere un país mejor para sus hijos.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div id="unete" className="lg:col-span-5">
              <div className="relative h-full rounded-2xl bg-gradient-cta p-8 text-white overflow-hidden shadow-elegant">
                <div className="absolute -right-10 -bottom-10 w-60 h-60 rounded-full bg-white/10 blur-2xl"></div>
                <div className="relative">
                  <div className="text-xs font-bold tracking-[0.25em] text-white/90 mb-3">
                    La Molina NECESITA DECISIONES FIRMES.
                  </div>
                  <h3 className="font-display text-4xl md:text-5xl leading-tight mb-8">
                    SÚMATE AL <br /> CAMBIO.
                  </h3>
                  <div className="grid grid-cols-3 gap-4 mb-8 text-center">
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
                        className="lucide lucide-user-plus w-8 h-8 mx-auto mb-2"
                      >
                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                        <circle cx="9" cy="7" r="4"></circle>
                        <line x1="19" x2="19" y1="8" y2="14"></line>
                        <line x1="22" x2="16" y1="11" y2="11"></line>
                      </svg>
                      <div className="text-[11px] font-black tracking-wider">
                        SÉ VOLUNTARIO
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
                        className="lucide lucide-share2 w-8 h-8 mx-auto mb-2"
                      >
                        <circle cx="18" cy="5" r="3"></circle>
                        <circle cx="6" cy="12" r="3"></circle>
                        <circle cx="18" cy="19" r="3"></circle>
                        <line x1="8.59" x2="15.42" y1="13.51" y2="17.49"></line>
                        <line x1="15.41" x2="8.59" y1="6.51" y2="10.49"></line>
                      </svg>
                      <div className="text-[11px] font-black tracking-wider">
                        COMPARTE EL MENSAJE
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
                        className="lucide lucide-heart w-8 h-8 mx-auto mb-2"
                      >
                        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
                      </svg>
                      <div className="text-[11px] font-black tracking-wider">
                        DEFIENDE EL FUTURO
                      </div>
                      <div className="text-[10px] text-white/80 mt-1">
                        Juntos lo lograremos
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-bold uppercase tracking-wide ring-offset-background transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 bg-secondary text-white hover:bg-secondary/85 border border-white/10 h-14 rounded-md px-8 text-base w-full"
                      type="button"
                      aria-haspopup="dialog"
                      aria-expanded="false"
                      aria-controls="radix-:rg:"
                      data-state="closed"
                    >
                      QUIERO SUMARME
                    </button>
                    <button
                      className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-bold uppercase tracking-wide ring-offset-background transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 h-14 rounded-md px-8 text-base w-full bg-white text-secondary hover:bg-white/90"
                      type="button"
                      aria-haspopup="dialog"
                      aria-expanded="false"
                      aria-controls="radix-:rj:"
                      data-state="closed"
                    >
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
                        className="lucide lucide-heart fill-current"
                      >
                        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
                      </svg>{" "}
                      DONAR
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-20 pt-16 border-t border-border">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
              <div>
                <div className="text-xs font-bold tracking-[0.25em] text-primary mb-2">
                  REVISTA OFICIAL DE MOVIMIENTO MOLINENSE
                </div>
                <h3 className="font-display text-3xl md:text-4xl">
                  VOCES <span className="text-primary">NARANJAS</span>
                </h3>
                <p className="text-sm md:text-base text-muted-foreground mt-3 max-w-2xl">
                  Nuestra revista digital donde podrás conocer todo lo que
                  sucede en Movimiento Molinense: análisis políticos, propuestas,
                  entrevistas y la voz de nuestros líderes.
                </p>
              </div>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-bold uppercase tracking-wide ring-offset-background transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 bg-primary text-primary-foreground hover:bg-primary-deep h-14 rounded-md px-8 text-base"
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
                    src="./assets/voces-molinenses-edicion-1.webp"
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
                  <div className="text-xs text-muted-foreground">
                    Agosto 2025
                  </div>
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
                    src="./assets/voces-molinenses-edicion-2.webp"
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
                  <div className="text-xs text-muted-foreground">
                    Junio 2025
                  </div>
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
                    src="./assets/voces-molinenses-edicion-3.webp"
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
                  <div className="text-xs text-muted-foreground">
                    Abril 2025
                  </div>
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
                    src="./assets/voces-molinenses-edicion-4.webp"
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
                  <div className="text-xs text-muted-foreground">
                    Marzo 2025
                  </div>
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
                    src="./assets/voces-molinenses-edicion-5.webp"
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
                  <div className="text-xs text-muted-foreground">
                    Enero 2025
                  </div>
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
                    src="./assets/voces-molinenses-edicion-6.webp"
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
          <div className="mt-20 pt-16 border-t border-border">
            <div className="text-center mb-12">
              <div className="text-xs font-bold tracking-[0.25em] text-primary mb-2">
                LEGADO POSITIVO
              </div>
              <h3 className="font-display text-3xl md:text-4xl mb-4">
                HECHOS QUE <span className="text-primary">TRANSFORMARON</span>{" "}
                La Molina
              </h3>
              <p className="text-sm md:text-base text-muted-foreground max-w-3xl mx-auto">
                La trayectoria de Perla Espinoza y su equipo de gestión municipal
              han dejado obras y políticas que cambiaron la calidad de vida
              vecinal. Estos son algunos de los hitos y propuestas más
              destacados para La Molina.
            </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6 border-border shadow-card hover:shadow-elegant hover:-translate-y-1 transition-smooth group">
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
                  Se controló la hiperinflación que en 1990 alcanzó más de
                  7,000% anual y se sentaron las bases del modelo económico que
                  ha permitido el crecimiento sostenido dLa Molina durante
                  décadas.
                </p>
              </div>
              <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6 border-border shadow-card hover:shadow-elegant hover:-translate-y-1 transition-smooth group">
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
              </div>
              <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6 border-border shadow-card hover:shadow-elegant hover:-translate-y-1 transition-smooth group">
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
                  Más de 3,000 colegios construidos, electrificación rural,
                  postas médicas, carreteras y agua potable que llegaron por
                  primera vez a comunidades alejadas.
                </p>
              </div>
              <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6 border-border shadow-card hover:shadow-elegant hover:-translate-y-1 transition-smooth group">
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
              </div>
              <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6 border-border shadow-card hover:shadow-elegant hover:-translate-y-1 transition-smooth group">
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
                  Firma del Acta de Brasilia que cerró definitivamente más de
                  170 años de conflictos limítrofes y abrió una era de
                  integración con nuestro vecino del norte.
                </p>
              </div>
              <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6 border-border shadow-card hover:shadow-elegant hover:-translate-y-1 transition-smooth group">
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
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
