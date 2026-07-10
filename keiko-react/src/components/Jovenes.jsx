import React from "react";
export default function Jovenes() {
  return (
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
            SUMATE A UNA <span className="text-primary">CAMPAÑA</span> VECINAL CON EXPERIENCIA
          </h3>
          <p className="text-lg text-white/85 mb-4 max-w-2xl">
            En Movimiento Molinense creemos que ningún cambio real es posible sin la
            energía, el talento y el compromiso de nuestra juventud.
          </p>
          <p className="text-base text-white/85 mb-8 max-w-2xl leading-relaxed">
            Por eso impulsamos a las nuevas generaciones a tomar un rol
            protagónico: en la política, en el emprendimiento, en la educación y
            en cada espacio donde se construya La Molina que merecemos.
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
                  Participación real de los jóvenes en las decisiones del país.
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
              QUIERO REUNIRME
            </button>
            <a
              href="#propuestas"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-bold uppercase tracking-wide ring-offset-background transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 border-2 border-white text-white bg-white/5 backdrop-blur-sm hover:bg-white hover:text-secondary h-14 rounded-md px-8 text-base"
            >
              VER PROPUESTAS CANDIDATA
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
              VECINOS EN ACCIÓN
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
                  Capacítate gratis en política, comunicación, gestión pública y
                  liderazgo.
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
  );
}
