import React from "react";
import { Link } from "react-router-dom";
export default function Equipo() {
  return (
    <section className="py-20 bg-section-dark text-white">
      <div className="container mx-auto grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7">
          <h3 className="font-display text-3xl md:text-4xl mb-8">
            LOGROS <span className="text-secondary">Y EXPERIENCIA</span>
          </h3>
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="rounded-lg border shadow-sm bg-white/10 border-white/20 p-6 text-white transition-smooth hover:bg-white/15 hover:-translate-y-1 hover:border-primary/60 group">
              <div className="w-12 h-12 rounded-md bg-primary/25 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-smooth">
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
              <div className="font-bold text-base mb-2 text-white">
                Experiencia en Gestion
              </div>
              <p className="text-sm text-white/85 leading-relaxed">
                Amplia trayectoria al servicio del país y participación activa
                en decisiones de Estado.
              </p>
            </div>
            <div className="rounded-lg border shadow-sm bg-white/10 border-white/20 p-6 text-white transition-smooth hover:bg-white/15 hover:-translate-y-1 hover:border-primary/60 group">
              <div className="w-12 h-12 rounded-md bg-primary/25 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-smooth">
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
                  className="lucide lucide-briefcase w-6 h-6 text-primary group-hover:text-primary-foreground"
                >
                  <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                  <rect width="20" height="14" x="2" y="6" rx="2"></rect>
                </svg>
              </div>
              <div className="font-bold text-base mb-2 text-white">
                Experiencia en Otros Distritos
              </div>
              <p className="text-sm text-white/85 leading-relaxed">
                Conocimiento profundo del Estado y de las necesidades reales de
                los peruanos.
              </p>
            </div>
            <div className="rounded-lg border shadow-sm bg-white/10 border-white/20 p-6 text-white transition-smooth hover:bg-white/15 hover:-translate-y-1 hover:border-primary/60 group">
              <div className="w-12 h-12 rounded-md bg-primary/25 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-smooth">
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
                  className="lucide lucide-chart-column w-6 h-6 text-primary group-hover:text-primary-foreground"
                >
                  <path d="M3 3v16a2 2 0 0 0 2 2h16"></path>
                  <path d="M18 17V9"></path>
                  <path d="M13 17V5"></path>
                  <path d="M8 17v-3"></path>
                </svg>
              </div>
              <div className="font-bold text-base mb-2 text-white">
                Siempre en Defensa del Vecino
              </div>
              <p className="text-sm text-white/85 leading-relaxed">
                Promotora del crecimiento, la inversión privada y la generación
                de empleo formal.
              </p>
            </div>
            <div className="rounded-lg border shadow-sm bg-white/10 border-white/20 p-6 text-white transition-smooth hover:bg-white/15 hover:-translate-y-1 hover:border-primary/60 group">
              <div className="w-12 h-12 rounded-md bg-primary/25 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-smooth">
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
              <div className="font-bold text-base mb-2 text-white">
                Plan de Gobierno Estructurado
              </div>
              <p className="text-sm text-white/85 leading-relaxed">
                Reformas y soluciones reales para un país moderno, competitivo y
                con oportunidades.
              </p>
            </div>
          </div>
        </div>
        <div id="equipo" className="lg:col-span-5">
          <div className="text-[10px] font-bold tracking-widest text-primary mb-2">
            FÓRMULA MUNICIPAL 2026
          </div>
          <h3 className="font-display text-3xl md:text-4xl mb-8">
            NUESTRO <span className="text-secondary">EQUIPO</span>
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <Link className="text-center group" to="/equipo/luis-galarreta">
              <div className="aspect-square rounded-xl overflow-hidden mb-3 ring-2 ring-white/10 group-hover:ring-primary transition-smooth">
                <img
                  src="/assets/regidor.webp"
                  alt="Luis Galarreta Velarde"
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-110 transition-smooth"
                />
              </div>
              <div className="font-bold text-sm leading-tight">
                Luis Galarreta Velarde
              </div>
              <div className="text-xs text-primary mt-0.5">
                1ra Vicepresidencia
              </div>
            </Link>
            <Link className="text-center group" to="/equipo/miguel-torres">
              <div className="aspect-square rounded-xl overflow-hidden mb-3 ring-2 ring-white/10 group-hover:ring-primary transition-smooth">
                <img
                  src="/assets/regidor.webp"
                  alt="Miguel Ángel Torres Morales"
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-110 transition-smooth"
                />
              </div>
              <div className="font-bold text-sm leading-tight">
                Miguel Ángel Torres Morales
              </div>
              <div className="text-xs text-primary mt-0.5">
                2da Vicepresidencia
              </div>
            </Link>
            <Link className="text-center group" to="/equipo/martha-moyano">
              <div className="aspect-square rounded-xl overflow-hidden mb-3 ring-2 ring-white/10 group-hover:ring-primary transition-smooth">
                <img
                  src="/assets/regidor.webp"
                  alt="Martha Lupe Moyano Delgado"
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-110 transition-smooth"
                />
              </div>
              <div className="font-bold text-sm leading-tight">
                Martha Lupe Moyano Delgado
              </div>
              <div className="text-xs text-primary mt-0.5">Senado · Lima</div>
            </Link>
            <Link className="text-center group" to="/equipo/patricia-juarez">
              <div className="aspect-square rounded-xl overflow-hidden mb-3 ring-2 ring-white/10 group-hover:ring-primary transition-smooth">
                <img
                  src="/assets/regidor.webp"
                  alt="Carmen Patricia Juárez Gallegos"
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-110 transition-smooth"
                />
              </div>
              <div className="font-bold text-sm leading-tight">
                Carmen Patricia Juárez Gallegos
              </div>
              <div className="text-xs text-primary mt-0.5">Senado · Lima</div>
            </Link>
            <Link className="text-center group" to="/equipo/alejandro-aguinaga">
              <div className="aspect-square rounded-xl overflow-hidden mb-3 ring-2 ring-white/10 group-hover:ring-primary transition-smooth">
                <img
                  src="/assets/regidor.webp"
                  alt="Alejandro Aurelio Aguinaga Recuenco"
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-110 transition-smooth"
                />
              </div>
              <div className="font-bold text-sm leading-tight">
                Alejandro Aurelio Aguinaga Recuenco
              </div>
              <div className="text-xs text-primary mt-0.5">
                Senado · Lambayeque
              </div>
            </Link>
          </div>
          <Link
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-bold uppercase tracking-wide ring-offset-background transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 bg-primary text-primary-foreground hover:bg-primary-deep h-11 px-6 py-2 w-full mt-6"
            to="/equipo"
          >
            Conoce a todo nuestro equipo{" "}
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
              className="lucide lucide-chevron-right"
            >
              <path d="m9 18 6-6-6-6"></path>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
