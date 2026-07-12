import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function PlanGobierno() {
  const [activeTab, setActiveTab] = useState("seguridad");
  return (
    <>
      <section id="propuestas" className="py-20 bg-background">
        <div className="container mx-auto grid lg:grid-cols-12 gap-12" >
          <div className="lg:col-span-4">
            <img
              src="/assets/perla-espinoza-alcaldesa-la-molina.webp"
              alt="Retrato de Perla Espinoza, futura Alcaldesa de La Molina"
              loading="lazy"
              width="400"
              height="500"
              className="w-full rounded-xl shadow-card mb-6 object-cover"
            />
            <div className="text-sm font-bold tracking-widest text-muted-foreground mb-2">
              ¿QUIÉN ES
            </div>
            <h3 className="font-display text-3xl text-primary mb-5 text-secondary">
              PERLA ESPINOZA?
            </h3>
            <div className="space-y-3 text-muted-foreground">
              <p>
                Líder política con experiencia en gestión pública y visión de
                desarrollo para La Molina.
              </p>
              <p>
                Ha liderado propuestas enfocadas en el crecimiento económico, la
                estabilidad, la lucha contra la corrupción y el fortalecimiento
                de las instituciones.
              </p>
              <p>
                Hoy encabeza un equipo comprometido con{" "}
                <strong className="text-foreground">transformar La Molina</strong>{" "}
                y devolverle a los peruanos seguridad, oportunidades y
                esperanza.
              </p>
            </div>
            <Link
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-bold uppercase tracking-wide ring-offset-background transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 bg-primary text-primary-foreground hover:bg-primary-deep h-14 rounded-md px-8 text-base mt-6"
              to="/perla-espinoza"
            >
              Conoce más sobre Perla{" "}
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
            </Link>
          </div>
          <div id="plan" className="lg:col-span-8">
            <div className="mb-6">
              <div className="text-sm font-bold tracking-widest text-muted-foreground mb-2">
                NUESTRO PLAN DE GOBIERNO
              </div>
              <h3 className="font-display text-3xl md:text-4xl">
                2026 — <span className="text-secondary">2031</span>
              </h3>
            </div>
            <div dir="ltr" data-orientation="horizontal" className="w-full">
              <div
                role="tablist"
                aria-orientation="horizontal"
                className="items-center justify-center text-muted-foreground w-full h-auto flex flex-wrap gap-1 bg-muted p-1 rounded-lg"
                tabindex="0"
                data-orientation="horizontal"
                style={{ outline: "none" }}
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "seguridad"}
                  aria-controls="radix-:r6:-content-seguridad"
                  data-state={activeTab === "seguridad" ? "active" : "inactive"}
                  onClick={() => setActiveTab("seguridad")}
                  id="radix-:r6:-trigger-seguridad"
                  className={`inline-flex items-center justify-center whitespace-nowrap px-3 ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 flex-1 min-w-[110px] gap-2 rounded-md py-3 text-xs font-bold uppercase tracking-wider ${activeTab === "seguridad" ? "bg-secondary text-secondary-foreground shadow-sm" : "hover:bg-muted hover:text-muted-foreground"}`}
                  tabindex="-1"
                  data-orientation="horizontal"
                  data-radix-collection-item=""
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
                    className="lucide lucide-shield w-4 h-4"
                  >
                    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path>
                  </svg>{" "}
                  Seguridad
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "economia"}
                  aria-controls="radix-:r6:-content-economia"
                  data-state={activeTab === "economia" ? "active" : "inactive"}
                  onClick={() => setActiveTab("economia")}
                  id="radix-:r6:-trigger-economia"
                  className={`inline-flex items-center justify-center whitespace-nowrap px-3 ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 flex-1 min-w-[110px] gap-2 rounded-md py-3 text-xs font-bold uppercase tracking-wider ${activeTab === "economia" ? "bg-secondary text-secondary-foreground shadow-sm" : "hover:bg-muted hover:text-muted-foreground"}`}
                  tabindex="-1"
                  data-orientation="horizontal"
                  data-radix-collection-item=""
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
                    className="lucide lucide-trending-up w-4 h-4"
                  >
                    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline>
                    <polyline points="16 7 22 7 22 13"></polyline>
                  </svg>{" "}
                  Economía
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "educacion"}
                  aria-controls="radix-:r6:-content-educacion"
                  data-state={activeTab === "educacion" ? "active" : "inactive"}
                  onClick={() => setActiveTab("educacion")}
                  id="radix-:r6:-trigger-educacion"
                  className={`inline-flex items-center justify-center whitespace-nowrap px-3 ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 flex-1 min-w-[110px] gap-2 rounded-md py-3 text-xs font-bold uppercase tracking-wider ${activeTab === "educacion" ? "bg-secondary text-secondary-foreground shadow-sm" : "hover:bg-muted hover:text-muted-foreground"}`}
                  tabindex="-1"
                  data-orientation="horizontal"
                  data-radix-collection-item=""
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
                    className="lucide lucide-graduation-cap w-4 h-4"
                  >
                    <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"></path>
                    <path d="M22 10v6"></path>
                    <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"></path>
                  </svg>{" "}
                  Educación
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "anticorrupcion"}
                  aria-controls="radix-:r6:-content-anticorrupcion"
                  data-state={activeTab === "anticorrupcion" ? "active" : "inactive"}
                  onClick={() => setActiveTab("anticorrupcion")}
                  id="radix-:r6:-trigger-anticorrupcion"
                  className={`inline-flex items-center justify-center whitespace-nowrap px-3 ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 flex-1 min-w-[110px] gap-2 rounded-md py-3 text-xs font-bold uppercase tracking-wider ${activeTab === "anticorrupcion" ? "bg-secondary text-secondary-foreground shadow-sm" : "hover:bg-muted hover:text-muted-foreground"}`}
                  tabindex="-1"
                  data-orientation="horizontal"
                  data-radix-collection-item=""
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
                    className="lucide lucide-scale w-4 h-4"
                  >
                    <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"></path>
                    <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"></path>
                    <path d="M7 21h10"></path>
                    <path d="M12 3v18"></path>
                    <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"></path>
                  </svg>{" "}
                  Anticorrupción
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "salud"}
                  aria-controls="radix-:r6:-content-salud"
                  data-state={activeTab === "salud" ? "active" : "inactive"}
                  onClick={() => setActiveTab("salud")}
                  id="radix-:r6:-trigger-salud"
                  className={`inline-flex items-center justify-center whitespace-nowrap px-3 ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 flex-1 min-w-[110px] gap-2 rounded-md py-3 text-xs font-bold uppercase tracking-wider ${activeTab === "salud" ? "bg-secondary text-secondary-foreground shadow-sm" : "hover:bg-muted hover:text-muted-foreground"}`}
                  tabindex="-1"
                  data-orientation="horizontal"
                  data-radix-collection-item=""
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
                    className="lucide lucide-heart-pulse w-4 h-4"
                  >
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
                    <path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"></path>
                  </svg>{" "}
                  Salud
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "infraestructura"}
                  aria-controls="radix-:r6:-content-infraestructura"
                  data-state={activeTab === "infraestructura" ? "active" : "inactive"}
                  onClick={() => setActiveTab("infraestructura")}
                  id="radix-:r6:-trigger-infraestructura"
                  className={`inline-flex items-center justify-center whitespace-nowrap px-3 ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 flex-1 min-w-[110px] gap-2 rounded-md py-3 text-xs font-bold uppercase tracking-wider ${activeTab === "infraestructura" ? "bg-secondary text-secondary-foreground shadow-sm" : "hover:bg-muted hover:text-muted-foreground"}`}
                  tabindex="-1"
                  data-orientation="horizontal"
                  data-radix-collection-item=""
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
                    className="lucide lucide-building2 w-4 h-4"
                  >
                    <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"></path>
                    <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"></path>
                    <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"></path>
                    <path d="M10 6h4"></path>
                    <path d="M10 10h4"></path>
                    <path d="M10 14h4"></path>
                    <path d="M10 18h4"></path>
                  </svg>{" "}
                  Infraestructura
                </button>
              </div>
              <div
                data-state={activeTab === "seguridad" ? "active" : "inactive"}
                data-orientation="horizontal"
                role="tabpanel"
                aria-labelledby="radix-:r6:-trigger-seguridad"
                hidden={activeTab !== "seguridad"}
                id="radix-:r6:-content-seguridad"
                tabindex="0"
                className="ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 mt-6"
                style={{ animationDuration: "0s" }}
              >
                <div className="grid md:grid-cols-2 gap-6 items-stretch">
                  <div className="rounded-xl overflow-hidden shadow-card aspect-[4/3]">
                    <img
                      src="/assets/seguridad-CugUEK5Y.webp"
                      alt="SEGURIDAD TOTAL"
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col">
                    <h4 className="font-display text-xl mb-4 text-secondary">
                      SEGURIDAD TOTAL
                    </h4>
                    <ul className="space-y-3 mb-5">
                      <li className="flex gap-3">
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
                          className="lucide lucide-circle-check w-5 h-5 text-primary shrink-0 mt-0.5"
                        >
                          <circle cx="12" cy="12" r="10"></circle>
                          <path d="m9 12 2 2 4-4"></path>
                        </svg>
                        <span className="text-sm text-muted-foreground">
                          Tecnología avanzada para combatir el crimen y la
                          delincuencia organizada.
                        </span>
                      </li>
                      <li className="flex gap-3">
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
                          className="lucide lucide-circle-check w-5 h-5 text-primary shrink-0 mt-0.5"
                        >
                          <circle cx="12" cy="12" r="10"></circle>
                          <path d="m9 12 2 2 4-4"></path>
                        </svg>
                        <span className="text-sm text-muted-foreground">
                          Fortalecimiento y modernización de la Policía Nacional
                          dLa Molina.
                        </span>
                      </li>
                      <li className="flex gap-3">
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
                          className="lucide lucide-circle-check w-5 h-5 text-primary shrink-0 mt-0.5"
                        >
                          <circle cx="12" cy="12" r="10"></circle>
                          <path d="m9 12 2 2 4-4"></path>
                        </svg>
                        <span className="text-sm text-muted-foreground">
                          Programas de prevención y oportunidades para nuestros
                          jóvenes.
                        </span>
                      </li>
                      <li className="flex gap-3">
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
                          className="lucide lucide-circle-check w-5 h-5 text-primary shrink-0 mt-0.5"
                        >
                          <circle cx="12" cy="12" r="10"></circle>
                          <path d="m9 12 2 2 4-4"></path>
                        </svg>
                        <span className="text-sm text-muted-foreground">
                          Cárceles productivas y régimen penitenciario firme.
                        </span>
                      </li>
                    </ul>
                    <div className="mt-auto p-5 rounded-lg border-l-4 border-l-secondary" style={{background: '#eef3fb'}}>
                      <p className="text-sm italic font-semibold text-secondary">
                        "una La Molina sin miedo, donde tu familia pueda vivir segura
                        y en paz."
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                data-state={activeTab === "economia" ? "active" : "inactive"}
                data-orientation="horizontal"
                role="tabpanel"
                aria-labelledby="radix-:r6:-trigger-economia"
                hidden={activeTab !== "economia"}
                id="radix-:r6:-content-economia"
                tabindex="0"
                className="ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 mt-6"
              >
                <div className="grid md:grid-cols-2 gap-6 items-stretch">
                  <div className="rounded-xl overflow-hidden shadow-card aspect-[4/3]">
                    <img
                      src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800"
                      alt="ECONOMÍA FUERTE"
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col">
                    <h4 className="font-display text-xl mb-4 text-secondary">
                      ECONOMÍA FUERTE
                    </h4>
                    <ul className="space-y-3 mb-5">
                      <li className="flex gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-5 h-5 text-primary shrink-0 mt-0.5"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>
                        <span className="text-sm text-muted-foreground">Generación masiva de empleo formal y reducción de la pobreza.</span>
                      </li>
                      <li className="flex gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-5 h-5 text-primary shrink-0 mt-0.5"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>
                        <span className="text-sm text-muted-foreground">Estabilidad macroeconómica y respeto al modelo de mercado.</span>
                      </li>
                      <li className="flex gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-5 h-5 text-primary shrink-0 mt-0.5"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>
                        <span className="text-sm text-muted-foreground">Apoyo a emprendedores, MYPES y pequeños comerciantes.</span>
                      </li>
                      <li className="flex gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-5 h-5 text-primary shrink-0 mt-0.5"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>
                        <span className="text-sm text-muted-foreground">Atracción de inversión privada nacional y extranjera.</span>
                      </li>
                    </ul>
                    <div className="mt-auto p-5 rounded-lg border-l-4 border-l-secondary" style={{background: '#eef3fb'}}>
                      <p className="text-sm italic font-semibold text-secondary">
                        "Trabajo para progresar. Oportunidades para todos los peruanos."
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                data-state={activeTab === "educacion" ? "active" : "inactive"}
                data-orientation="horizontal"
                role="tabpanel"
                aria-labelledby="radix-:r6:-trigger-educacion"
                hidden={activeTab !== "educacion"}
                id="radix-:r6:-content-educacion"
                tabindex="0"
                className="ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 mt-6"
              >
                <div className="grid md:grid-cols-2 gap-6 items-stretch">
                  <div className="rounded-xl overflow-hidden shadow-card aspect-[4/3]">
                    <img
                      src="https://images.unsplash.com/photo-1427504494785-319ce8372355?auto=format&fit=crop&q=80&w=800"
                      alt="REVOLUCIÓN EDUCATIVA"
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col">
                    <h4 className="font-display text-xl mb-4 text-secondary">
                      REVOLUCIÓN EDUCATIVA
                    </h4>
                    <ul className="space-y-3 mb-5">
                      <li className="flex gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-5 h-5 text-primary shrink-0 mt-0.5"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>
                        <span className="text-sm text-muted-foreground">Construcción de 2,000 colegios modernos en todo el Perú.</span>
                      </li>
                      <li className="flex gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-5 h-5 text-primary shrink-0 mt-0.5"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>
                        <span className="text-sm text-muted-foreground">Reforma educativa con enfoque en calidad y tecnología.</span>
                      </li>
                      <li className="flex gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-5 h-5 text-primary shrink-0 mt-0.5"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>
                        <span className="text-sm text-muted-foreground">Becas y programas de capacitación técnica para jóvenes.</span>
                      </li>
                      <li className="flex gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-5 h-5 text-primary shrink-0 mt-0.5"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>
                        <span className="text-sm text-muted-foreground">Maestros mejor preparados y mejor remunerados.</span>
                      </li>
                    </ul>
                    <div className="mt-auto p-5 rounded-lg border-l-4 border-l-secondary" style={{background: '#eef3fb'}}>
                      <p className="text-sm italic font-semibold text-secondary">
                        "Educación de calidad: la mejor herencia para nuestros hijos."
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                data-state={activeTab === "anticorrupcion" ? "active" : "inactive"}
                data-orientation="horizontal"
                role="tabpanel"
                aria-labelledby="radix-:r6:-trigger-anticorrupcion"
                hidden={activeTab !== "anticorrupcion"}
                id="radix-:r6:-content-anticorrupcion"
                tabindex="0"
                className="ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 mt-6"
              >
                <div className="grid md:grid-cols-2 gap-6 items-stretch">
                  <div className="rounded-xl overflow-hidden shadow-card aspect-[4/3]">
                    <img
                      src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=800"
                      alt="SHOCK ANTICORRUPCIÓN"
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col">
                    <h4 className="font-display text-xl mb-4 text-secondary">
                      SHOCK ANTICORRUPCIÓN
                    </h4>
                    <ul className="space-y-3 mb-5">
                      <li className="flex gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-5 h-5 text-primary shrink-0 mt-0.5"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>
                        <span className="text-sm text-muted-foreground">Digitalización total del Estado para eliminar trámites corruptos.</span>
                      </li>
                      <li className="flex gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-5 h-5 text-primary shrink-0 mt-0.5"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>
                        <span className="text-sm text-muted-foreground">Control y trazabilidad de todos los procesos públicos.</span>
                      </li>
                      <li className="flex gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-5 h-5 text-primary shrink-0 mt-0.5"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>
                        <span className="text-sm text-muted-foreground">Transparencia total en compras y licitaciones del Estado.</span>
                      </li>
                      <li className="flex gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-5 h-5 text-primary shrink-0 mt-0.5"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>
                        <span className="text-sm text-muted-foreground">Sanciones ejemplares contra funcionarios corruptos.</span>
                      </li>
                    </ul>
                    <div className="mt-auto p-5 rounded-lg border-l-4 border-l-secondary" style={{background: '#eef3fb'}}>
                      <p className="text-sm italic font-semibold text-secondary">
                        "Cero tolerancia. Cero corrupción. Cero impunidad."
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                data-state={activeTab === "salud" ? "active" : "inactive"}
                data-orientation="horizontal"
                role="tabpanel"
                aria-labelledby="radix-:r6:-trigger-salud"
                hidden={activeTab !== "salud"}
                id="radix-:r6:-content-salud"
                tabindex="0"
                className="ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 mt-6"
              >
                <div className="grid md:grid-cols-2 gap-6 items-stretch">
                  <div className="rounded-xl overflow-hidden shadow-card aspect-[4/3]">
                    <img
                      src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800"
                      alt="SALUD PARA TODOS"
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col">
                    <h4 className="font-display text-xl mb-4 text-secondary">
                      SALUD PARA TODOS
                    </h4>
                    <ul className="space-y-3 mb-5">
                      <li className="flex gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-5 h-5 text-primary shrink-0 mt-0.5"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>
                        <span className="text-sm text-muted-foreground">Acceso universal a servicios de salud de calidad.</span>
                      </li>
                      <li className="flex gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-5 h-5 text-primary shrink-0 mt-0.5"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>
                        <span className="text-sm text-muted-foreground">Modernización de hospitales y postas en todo el país.</span>
                      </li>
                      <li className="flex gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-5 h-5 text-primary shrink-0 mt-0.5"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>
                        <span className="text-sm text-muted-foreground">Medicamentos a precio justo y disponibilidad garantizada.</span>
                      </li>
                      <li className="flex gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-5 h-5 text-primary shrink-0 mt-0.5"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>
                        <span className="text-sm text-muted-foreground">Prevención y atención primaria fortalecida.</span>
                      </li>
                    </ul>
                    <div className="mt-auto p-5 rounded-lg border-l-4 border-l-secondary" style={{background: '#eef3fb'}}>
                      <p className="text-sm italic font-semibold text-secondary">
                        "Salud digna es un derecho, no un privilegio."
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                data-state={activeTab === "infraestructura" ? "active" : "inactive"}
                data-orientation="horizontal"
                role="tabpanel"
                aria-labelledby="radix-:r6:-trigger-infraestructura"
                hidden={activeTab !== "infraestructura"}
                id="radix-:r6:-content-infraestructura"
                tabindex="0"
                className="ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 mt-6"
              >
                <div className="grid md:grid-cols-2 gap-6 items-stretch">
                  <div className="rounded-xl overflow-hidden shadow-card aspect-[4/3]">
                    <img
                      src="https://images.unsplash.com/photo-1545648811-0e70404a373b?auto=format&fit=crop&q=80&w=800"
                      alt="PERÚ CONECTADO"
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col">
                    <h4 className="font-display text-xl mb-4 text-secondary">
                      PERÚ CONECTADO
                    </h4>
                    <ul className="space-y-3 mb-5">
                      <li className="flex gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-5 h-5 text-primary shrink-0 mt-0.5"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>
                        <span className="text-sm text-muted-foreground">Carreteras, puertos y aeropuertos modernos en todas las regiones.</span>
                      </li>
                      <li className="flex gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-5 h-5 text-primary shrink-0 mt-0.5"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>
                        <span className="text-sm text-muted-foreground">Agua potable y saneamiento para los sectores más vulnerables.</span>
                      </li>
                      <li className="flex gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-5 h-5 text-primary shrink-0 mt-0.5"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>
                        <span className="text-sm text-muted-foreground">Internet de alta velocidad para conectar al Perú profundo.</span>
                      </li>
                      <li className="flex gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-5 h-5 text-primary shrink-0 mt-0.5"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>
                        <span className="text-sm text-muted-foreground">Vivienda digna y proyectos de desarrollo urbano.</span>
                      </li>
                    </ul>
                    <div className="mt-auto p-5 rounded-lg border-l-4 border-l-secondary" style={{background: '#eef3fb'}}>
                      <p className="text-sm italic font-semibold text-secondary">
                        "Un Perú conectado es un Perú con oportunidades."
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
