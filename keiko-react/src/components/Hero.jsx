import React from "react";
export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden bg-secondary"
    >
      <div className="absolute inset-0">
        <img
          src="./assets/perla-espinoza-mitin-la-molina.webp"
          alt="Perla Espinoza, candidata a la Alcaldía de La Molina en mitin de campaña"
          fetchpriority="high"
          decoding="async"
          width="1920"
          height="1080"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-secondary via-secondary/75 to-transparent"></div>
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-secondary via-secondary/60 to-transparent"></div>
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-secondary/70 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/15 via-transparent to-transparent mix-blend-overlay pointer-events-none"></div>
      </div>
      <div className="container mx-auto relative z-10 pt-32 pb-16">
        <div className="lg:max-w-2xl text-white animate-float-up">
          <div className="flex items-center gap-3 mb-5">
            <div className="h-1 w-12 bg-primary"></div>
            <span className="text-primary font-bold tracking-[0.3em] text-sm">
              ALCALDESA 2026 — 2031
            </span>
          </div>
          <h1 className="font-display font-black text-6xl md:text-7xl lg:text-8xl leading-[0.95] mb-2 drop-shadow-lg">
            PERLA
          </h1>
          <div className="flex items-end gap-4 mb-6">
            <h2 className="font-display font-black text-5xl md:text-7xl lg:text-8xl leading-[0.95] text-primary drop-shadow-lg">
              ESPINOZA
            </h2>
            <div className="border-2 border-primary px-3 py-1 mb-2 hidden md:block">
              <div className="font-display font-black text-primary text-xl leading-none">
                20
              </div>
              <div className="font-display font-black text-primary text-xl leading-none">
                26
              </div>
            </div>
          </div>
          <p className="text-2xl md:text-3xl font-display font-bold mb-3 max-w-2xl drop-shadow">
            La Molina vuelve al <span className="text-primary">ORDEN</span>, al{" "}
            <span className="text-primary">TRABAJO</span> y al{" "}
            <span className="text-primary">FUTURO</span>.
          </p>
          <p className="text-base md:text-lg text-white/90 mb-8 max-w-xl">
            Un país seguro, con empleo y oportunidades para todos. La
            experiencia y el liderazgo que La Molina necesita.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#plan"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-bold uppercase tracking-wide ring-offset-background transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 bg-gradient-cta text-white shadow-elegant hover:scale-[1.03] hover:shadow-glow h-14 rounded-md px-8 text-base"
            >
              Conoce el Plan de Gobierno
            </a>
            <button
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-bold uppercase tracking-wide ring-offset-background transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 border-2 border-white text-white bg-white/5 backdrop-blur-sm hover:bg-white hover:text-secondary h-14 rounded-md px-8 text-base"
              type="button"
              aria-haspopup="dialog"
              aria-expanded="false"
              aria-controls="radix-:r3:"
              data-state="closed"
            >
              Únete al Movimiento
            </button>
            <a
              href="#propuestas"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-bold uppercase tracking-wide ring-offset-background transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 border-2 border-white text-white bg-white/5 backdrop-blur-sm hover:bg-white hover:text-secondary h-14 rounded-md px-8 text-base"
            >
              Ver Propuestas Clave
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
