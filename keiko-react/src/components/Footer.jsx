import React from "react";
export default function Footer() {
  return (
    <footer id="contacto" className="bg-secondary text-white pt-16 pb-8">
      <div className="container mx-auto grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-3">
          <div className="mb-4">
            <img src="./assets/LOGO-1.png" alt="MOVIMIENTO MOLINENSE" className="h-28 object-contain" />
          </div>
          <p className="text-sm text-white/85">
            Por una La Molina con orden, trabajo y futuro.
          </p>
        </div>
        <div className="lg:col-span-2">
          <div className="text-xs font-black tracking-widest text-primary mb-4">
            ENLACES RÁPIDOS
          </div>
          <ul className="space-y-2 text-sm text-white/80">
            <li>
              <a
                href="#inicio"
                className="hover:text-primary transition-smooth"
              >
                Inicio
              </a>
            </li>
            <li>
              <a href="#plan" className="hover:text-primary transition-smooth">
                Plan de gobierno
              </a>
            </li>
            <li>
              <a
                href="#propuestas"
                className="hover:text-primary transition-smooth"
              >
                Propuestas
              </a>
            </li>
            <li>
              <a
                href="#equipo"
                className="hover:text-primary transition-smooth"
              >
                Equipo
              </a>
            </li>
            <li>
              <a
                href="#jovenes"
                className="hover:text-primary transition-smooth"
              >
                Jóvenes
              </a>
            </li>
            <li>
              <a
                href="#noticias"
                className="hover:text-primary transition-smooth"
              >
                Noticias
              </a>
            </li>
            <li>
              <a href="#unete" className="hover:text-primary transition-smooth">
                Únete
              </a>
            </li>
            <li>
              <a
                href="#contacto"
                className="hover:text-primary transition-smooth"
              >
                Contacto
              </a>
            </li>
          </ul>
        </div>
        <div className="lg:col-span-2">
          <div className="text-xs font-black tracking-widest text-primary mb-4">
            SÍGUENOS EN REDES
          </div>
          <div className="flex gap-2">
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary flex items-center justify-center transition-smooth"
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
                className="lucide lucide-facebook w-4 h-4"
              >
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary flex items-center justify-center transition-smooth"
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
                className="lucide lucide-instagram w-4 h-4"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
              </svg>
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary flex items-center justify-center transition-smooth"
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
                className="lucide lucide-twitter w-4 h-4"
              >
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
              </svg>
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary flex items-center justify-center transition-smooth"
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
                className="lucide lucide-youtube w-4 h-4"
              >
                <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"></path>
                <path d="m10 15 5-3-5-3z"></path>
              </svg>
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sitio oficial"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary flex items-center justify-center transition-smooth"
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
                className="lucide lucide-send w-4 h-4"
              >
                <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"></path>
                <path d="m21.854 2.147-10.94 10.939"></path>
              </svg>
            </a>
          </div>
        </div>
        <div className="lg:col-span-2">
          <div className="text-xs font-black tracking-widest text-primary mb-4">
            CONTÁCTANOS
          </div>
          <ul className="space-y-3 text-sm text-white/80">
            <li className="flex gap-2">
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
                className="lucide lucide-phone w-4 h-4 text-primary shrink-0"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>{" "}
              (01) 123 4567
            </li>
            <li className="flex gap-2">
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
                className="lucide lucide-mail w-4 h-4 text-primary shrink-0"
              >
                <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
              </svg>{" "}
              hola@fuerzapopular.com.pe
            </li>
            <li className="flex gap-2">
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
                className="lucide lucide-map-pin w-4 h-4 text-primary shrink-0"
              >
                <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>{" "}
              Lima, La Molina
            </li>
          </ul>
        </div>
        <div className="lg:col-span-3">
          <div className="text-xs font-black tracking-widest text-primary mb-4">
            NEWSLETTER
          </div>
          <p className="text-sm text-white/85 mb-3">
            Déjanos tu correo y recibe las novedades del movimiento.
          </p>
          <form className="flex gap-2">
            <input
              type="email"
              className="flex h-10 w-full rounded-md border px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm bg-white/10 border-white/20 text-white placeholder:text-white/50"
              placeholder="Tu correo electrónico"
              maxlength="255"
              required=""
              value=""
            />
            <button
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-bold uppercase tracking-wide ring-offset-background transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 bg-primary text-primary-foreground hover:bg-primary-deep h-11 px-6 py-2"
              type="submit"
            >
              ENVIAR
            </button>
          </form>
        </div>
      </div>
      <div className="container mx-auto mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row gap-4 items-center justify-between">
        <p className="text-xs text-white/75">
          © 2026 Movimiento Molinense. Todos los derechos reservados.
        </p>
        <div className="flex gap-5 text-xs text-white/75">
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary"
          >
            Política de Privacidad
          </a>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary"
          >
            Términos y Condiciones
          </a>
        </div>
        <div className="text-right">
          <div className="font-display font-black text-xl">
            PERLA <span className="text-primary">ESPINOZA</span>
          </div>
          <div className="font-display font-black text-xs text-white/75 tracking-widest">
            2026 — 2031
          </div>
        </div>
      </div>
      <div className="container mx-auto mt-6 pt-5 border-t border-white/5">
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-center text-center">
          <p className="text-xs text-white/50">
            Desarrollado por <strong>KEVIN AVALOS</strong> - Todos los derechos
            reservados
          </p>
        </div>
      </div>
    </footer>
  );
}
