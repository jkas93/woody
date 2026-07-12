import React, { useState } from "react";
import Modal from "./Modal";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDonateOpen, setIsDonateOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 transition-smooth bg-gradient-to-b from-secondary/80 to-transparent">
        <nav className="container mx-auto flex items-center justify-between py-4">
          <a href="#inicio" className="flex items-center">
            <img src="/assets/LOGO-1.png" alt="MOVIMIENTO MOLINENSE" className="h-16 md:h-28 object-contain" width="112" height="112" />
          </a>
          {isMobileMenuOpen && (
            <button
              type="button"
              aria-label="Cerrar menú"
              className="fixed inset-0 z-40 bg-black/45 lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
          )}
          <ul
            id="mobile-navigation"
            className={`lg:flex items-center gap-7 ${isMobileMenuOpen ? "fixed right-3 top-20 z-50 flex max-h-[calc(100dvh-6rem)] w-[min(76vw,300px)] flex-col items-stretch gap-0.5 overflow-y-auto rounded-2xl border border-border border-t-4 border-t-primary bg-background p-3 shadow-elegant lg:static lg:max-h-none lg:w-auto lg:overflow-visible lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0" : "hidden"}`}
          >
            <li className="mb-1 border-b border-border px-3 pb-2 font-display text-[0.65rem] font-extrabold tracking-[0.18em] text-secondary lg:hidden">
              NAVEGACIÓN
            </li>
            <li>
              <a
                href="#inicio"
                className="block rounded-lg px-3 py-2.5 text-xs font-bold tracking-wider text-secondary transition-smooth hover:bg-muted hover:text-primary lg:rounded-none lg:p-0 lg:text-xs lg:text-white/90 lg:hover:bg-transparent"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                INICIO
              </a>
            </li>
            <li>
              <a
                href="#plan"
                className="block rounded-lg px-3 py-2.5 text-xs font-bold tracking-wider text-secondary transition-smooth hover:bg-muted hover:text-primary lg:rounded-none lg:p-0 lg:text-xs lg:text-white/90 lg:hover:bg-transparent"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                PLAN DE GOBIERNO
              </a>
            </li>
            <li>
              <a
                href="#propuestas"
                className="block rounded-lg px-3 py-2.5 text-xs font-bold tracking-wider text-secondary transition-smooth hover:bg-muted hover:text-primary lg:rounded-none lg:p-0 lg:text-xs lg:text-white/90 lg:hover:bg-transparent"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                PROPUESTAS
              </a>
            </li>
            <li>
              <a
                href="#equipo"
                className="block rounded-lg px-3 py-2.5 text-xs font-bold tracking-wider text-secondary transition-smooth hover:bg-muted hover:text-primary lg:rounded-none lg:p-0 lg:text-xs lg:text-white/90 lg:hover:bg-transparent"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                EQUIPO
              </a>
            </li>
            <li>
              <a
                href="#jovenes"
                className="block rounded-lg px-3 py-2.5 text-xs font-bold tracking-wider text-secondary transition-smooth hover:bg-muted hover:text-primary lg:rounded-none lg:p-0 lg:text-xs lg:text-white/90 lg:hover:bg-transparent"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                JÓVENES
              </a>
            </li>
            <li>
              <a
                href="#noticias"
                className="block rounded-lg px-3 py-2.5 text-xs font-bold tracking-wider text-secondary transition-smooth hover:bg-muted hover:text-primary lg:rounded-none lg:p-0 lg:text-xs lg:text-white/90 lg:hover:bg-transparent"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                NOTICIAS
              </a>
            </li>
            <li>
              <a
                href="#unete"
                className="block rounded-lg px-3 py-2.5 text-xs font-bold tracking-wider text-secondary transition-smooth hover:bg-muted hover:text-primary lg:rounded-none lg:p-0 lg:text-xs lg:text-white/90 lg:hover:bg-transparent"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                ÚNETE
              </a>
            </li>
            <li>
              <a
                href="#contacto"
                className="block rounded-lg px-3 py-2.5 text-xs font-bold tracking-wider text-secondary transition-smooth hover:bg-muted hover:text-primary lg:rounded-none lg:p-0 lg:text-xs lg:text-white/90 lg:hover:bg-transparent"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                CONTACTO
              </a>
            </li>
          </ul>
          <div className="flex items-center gap-3">
            <button
              className="items-center justify-center gap-2 whitespace-nowrap text-sm font-bold uppercase tracking-wide ring-offset-background transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 bg-gradient-cta text-white rounded-full shadow-elegant hover:scale-105 animate-pulse-orange h-11 px-6 py-2 hidden sm:inline-flex"
              type="button"
              aria-haspopup="dialog"
              aria-expanded="false"
              aria-controls="radix-:r0:"
              data-state="closed"
              onClick={() => setIsDonateOpen(true)}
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
              DONA
            </button>
            <button
              onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-secondary/90 text-white shadow-card transition-smooth hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white lg:hidden"
              aria-label="Menú"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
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
                className="lucide lucide-menu"
              >
                <line x1="4" x2="20" y1="12" y2="12"></line>
                <line x1="4" x2="20" y1="6" y2="6"></line>
                <line x1="4" x2="20" y1="18" y2="18"></line>
              </svg>
            </button>
          </div>
        </nav>
      </header>
      <Modal
        isOpen={isDonateOpen}
        onClose={() => setIsDonateOpen(false)}
        title="Donar a Movimiento Molinense"
      >
        <p className="mb-4">
          Tu aporte nos ayuda a seguir recorriendo el país y llevando nuestro
          mensaje de Orden y Futuro.
        </p>
        <div className="flex gap-2">
          <button className="flex-1 bg-primary text-white rounded-md py-3 font-bold hover:bg-primary-deep">
            S/ 20
          </button>
          <button className="flex-1 bg-primary text-white rounded-md py-3 font-bold hover:bg-primary-deep">
            S/ 50
          </button>
          <button className="flex-1 bg-primary text-white rounded-md py-3 font-bold hover:bg-primary-deep">
            S/ 100
          </button>
        </div>
        <button className="w-full mt-3 border-2 border-primary text-primary rounded-md py-3 font-bold hover:bg-primary hover:text-white transition-colors">
          Otro monto
        </button>
      </Modal>
    </>
  );
}
