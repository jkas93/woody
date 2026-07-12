import React from "react";
import Modal from "./Modal";

export default function ModalSumate({ isOpen, onClose, titulo = "Quiero Sumarme" }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={titulo}>
      <p className="mb-5 text-muted-foreground text-sm leading-relaxed">
        Únete a Movimiento Molinense y sé parte del cambio en La Molina. Déjanos
        tus datos y nos pondremos en contacto contigo a la brevedad.
      </p>
      <form
        className="flex flex-col gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          onClose();
        }}
      >
        <input
          type="text"
          placeholder="Nombres completos"
          required
          className="border border-border bg-muted rounded-md p-3 w-full text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <input
          type="email"
          placeholder="Correo electrónico"
          required
          className="border border-border bg-muted rounded-md p-3 w-full text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <input
          type="tel"
          placeholder="Teléfono / WhatsApp"
          className="border border-border bg-muted rounded-md p-3 w-full text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <select className="border border-border bg-muted rounded-md p-3 w-full text-sm focus:outline-none focus:ring-2 focus:ring-primary text-muted-foreground">
          <option value="">¿Cómo quieres participar?</option>
          <option value="voluntario">Ser voluntario</option>
          <option value="reunion">Reunirme con el equipo</option>
          <option value="donar">Apoyar la campaña</option>
          <option value="difundir">Difundir el mensaje</option>
        </select>
        <button
          type="submit"
          className="bg-primary text-white font-bold rounded-md py-3 mt-1 hover:bg-primary/90 transition-colors tracking-wide uppercase text-sm"
        >
          Enviar datos
        </button>
      </form>
    </Modal>
  );
}
