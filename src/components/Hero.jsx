import React, { useState } from "react";
import ModalSumate from "./ModalSumate";

export default function Hero() {
  const [modalOpen, setModalOpen] = useState(false);
  return (
    <>
      <ModalSumate isOpen={modalOpen} onClose={() => setModalOpen(false)} titulo="Súmate al Equipo" />
      <section
        id="inicio"
        className="bg-secondary relative min-h-screen overflow-hidden pt-24"
      >
      {/* Background crowd image faintly blended */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/perla-espinoza-mitin-la-molina.webp"
          alt="Mitin de campaña"
          fetchpriority="high"
          decoding="async"
          className="w-full h-full object-cover object-center"
          style={{ opacity: 0.25 }}
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to right, #003c80 30%, rgba(0,60,128,0.6) 70%, rgba(0,60,128,0.2) 100%)" }}></div>
      </div>

      {/* Two-column layout using explicit flex row */}
      <div
        className="relative z-10 w-full min-h-screen flex flex-row items-stretch"
      >
        {/* LEFT COLUMN — text + logo + buttons */}
        <div
          className="text-white w-full md:w-[52%] flex flex-col justify-center px-6 md:px-0"
          style={{ paddingLeft: "clamp(1.5rem, 6%, 5rem)", paddingTop: "2rem", paddingBottom: "4rem" }}
        >
          <p
            style={{ fontStyle: "italic", fontWeight: 900, letterSpacing: "0.2em", fontSize: "0.85rem", marginBottom: "1.5rem", textTransform: "uppercase", textShadow: "0 2px 4px rgba(0,0,0,0.4)" }}
          >
            ALCALDESA 2026 — 2031
          </p>

          <img
            src="/assets/LOGO-1.png"
            alt="Perla Espinoza Alcaldesa - La Molina"
            style={{ maxWidth: "480px", width: "100%", marginBottom: "2rem", filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.5))" }}
          />

          <h2
            style={{ fontStyle: "italic", fontWeight: 900, fontSize: "clamp(1.3rem, 2.2vw, 2rem)", marginBottom: "1rem", lineHeight: 1.25, textShadow: "0 2px 4px rgba(0,0,0,0.4)", maxWidth: "500px" }}
          >
            La Molina vuelve al ORDEN, al TRABAJO y al FUTURO.
          </h2>

          <p
            style={{ fontStyle: "italic", fontWeight: 700, fontSize: "clamp(0.85rem, 1.2vw, 1.1rem)", marginBottom: "2.5rem", lineHeight: 1.5, maxWidth: "480px", textShadow: "0 1px 3px rgba(0,0,0,0.3)" }}
          >
            Un país seguro, con empleo y oportunidades para todos. La experiencia y el liderazgo que La Molina necesita.
          </p>

          {/* Buttons row 1 */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", alignItems: "flex-start" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              <a
                href="#plan"
                className="inline-flex items-center justify-center bg-primary text-white font-black not-italic uppercase tracking-[0.08em] text-[0.7rem] px-5 py-3 rounded-md shadow-[0_4px_15px_rgba(0,0,0,0.3)] no-underline whitespace-nowrap border-2 border-primary hover:bg-primary-deep transition-colors"
              >
                CONOCE EL PLAN DE GOBIERNO
              </a>
              <button
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center justify-center bg-transparent text-white font-black not-italic uppercase tracking-[0.08em] text-[0.7rem] px-5 py-3 rounded-md text-center border-2 border-white/50 hover:bg-white/10 transition-colors cursor-pointer"
              >
                SÚMATE AL EQUIPO
              </button>
            </div>
            <a
              href="#propuestas"
              className="inline-flex items-center justify-center bg-transparent text-white font-black not-italic uppercase tracking-[0.08em] text-[0.7rem] px-5 py-3 rounded-md shadow-[0_4px_15px_rgba(0,0,0,0.2)] no-underline whitespace-nowrap border-2 border-[#009FE3] hover:bg-white/10 transition-colors"
            >
              VER PROPUESTAS CLAVE
            </a>
          </div>
        </div>

        {/* RIGHT COLUMN — candidate photo, hidden on mobile */}
        <div
          className="hidden md:flex"
          style={{ width: "48%", alignItems: "flex-end", justifyContent: "center", overflow: "hidden", position: "relative" }}
        >
          <img
            src="/assets/perla-espinoza-hero.webp"
            alt="Perla Espinoza"
            style={{
              height: "105vh",
              maxHeight: "none",
              width: "auto",
              objectFit: "contain",
              objectPosition: "bottom center",
              filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.6))",
              display: "block",
              marginBottom: "-2vh"
            }}
          />
        </div>
      </div>
      </section>
    </>
  );
}


