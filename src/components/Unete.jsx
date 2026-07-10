import React, { useState } from "react";
import Modal from "./Modal";

export default function Unete() {
  const [isSumarmeOpen, setIsSumarmeOpen] = useState(false);

  return (
    <>
      <Modal
        isOpen={isSumarmeOpen}
        onClose={() => setIsSumarmeOpen(false)}
        title="Quiero Sumarme"
      >
        <p className="mb-4">
          Únete a Movimiento Molinense y se parte del cambio. Por favor, déjanos tus
          datos y nos pondremos en contacto contigo.
        </p>
        <form className="flex flex-col gap-3">
          <input
            type="text"
            placeholder="Nombres"
            className="border border-border bg-background rounded-md p-3 w-full"
          />
          <input
            type="email"
            placeholder="Correo electrónico"
            className="border border-border bg-background rounded-md p-3 w-full"
          />
          <input
            type="tel"
            placeholder="Teléfono"
            className="border border-border bg-background rounded-md p-3 w-full"
          />
          <button
            type="button"
            onClick={() => setIsSumarmeOpen(false)}
            className="bg-primary text-white font-bold rounded-md py-3 mt-2 hover:bg-primary-deep transition-colors"
          >
            Enviar Datos
          </button>
        </form>
      </Modal>
    </>
  );
}
