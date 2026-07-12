import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";

const miembros = {
  "luis-galarreta": {
    nombre: "Luis Galarreta Velarde",
    cargo: "1ra Vicepresidencia",
    foto: "/assets/regidor.webp",
    profesion: "Abogado y político",
    lugar: "Lima, Perú",
    bio: "Abogado y político con amplia trayectoria en el Congreso de la República. Ha ocupado cargos relevantes en la política nacional y es reconocido por su defensa de las instituciones democráticas y el Estado de Derecho.",
    logros: ["Ex Presidente del Congreso de la República", "Congresista de la República en múltiples períodos", "Especialista en derecho constitucional y gestión pública", "Defensor de la transparencia y la lucha anticorrupción"],
  },
  "miguel-torres": {
    nombre: "Miguel Ángel Torres Morales",
    cargo: "2da Vicepresidencia",
    foto: "/assets/regidor.webp",
    profesion: "Gestión pública",
    lugar: "Lima, Perú",
    bio: "Profesional con una sólida carrera en la política peruana, conocido por su trabajo en favor del bienestar ciudadano y el desarrollo institucional. Su experiencia lo posiciona como una pieza clave en el equipo de Perla Espinoza.",
    logros: ["Amplia trayectoria en la gestión pública", "Trabajo constante por el desarrollo de La Molina", "Especialista en políticas de seguridad ciudadana", "Comprometido con la transparencia y la rendición de cuentas"],
  },
  "martha-moyano": {
    nombre: "Martha Lupe Moyano Delgado",
    cargo: "Senado · Lima",
    foto: "/assets/regidor.webp",
    profesion: "Lideresa social y política",
    lugar: "Lima, Perú",
    bio: "Luchadora social y dirigente comunitaria con una historia de vida ejemplar. Hermana de María Elena Moyano, conocida por su valentía y compromiso con los sectores más vulnerables de la sociedad peruana.",
    logros: ["Congresista de la República por Lima", "Defensora de los derechos de las mujeres y familias", "Promotora del Vaso de Leche y programas sociales", "Referente nacional en liderazgo comunitario"],
  },
  "patricia-juarez": {
    nombre: "Carmen Patricia Juárez Gallegos",
    cargo: "Senado · Lima",
    foto: "/assets/regidor.webp",
    profesion: "Gestión legislativa",
    lugar: "Lima, Perú",
    bio: "Profesional comprometida con el desarrollo de Lima y el Perú. Con experiencia legislativa y trabajo en favor de las comunidades más necesitadas, aporta visión estratégica al equipo de Movimiento Molinense.",
    logros: ["Congresista de la República por Lima", "Especialista en políticas sociales y educativas", "Trabajo en favor de la primera infancia y las mujeres", "Promotora de la inclusión y la equidad de género"],
  },
  "alejandro-aguinaga": {
    nombre: "Alejandro Aurelio Aguinaga Recuenco",
    cargo: "Senado · Lambayeque",
    foto: "/assets/regidor.webp",
    profesion: "Médico cirujano",
    lugar: "Lambayeque, Perú",
    bio: "Médico cirujano y político con vasta experiencia en el sistema de salud peruano y la gestión pública. Ha ocupado importantes cargos en el sector salud y en el Congreso de la República, representando a Lambayeque.",
    logros: ["Ex Ministro de Salud del Perú", "Congresista de la República por Lambayeque", "Especialista en políticas de salud pública", "Promotor de la reforma del sistema de salud peruano"],
  },
};

export default function MiembroEquipo() {
  const { slug } = useParams();
  const miembro = miembros[slug];

  useEffect(() => {
    window.scrollTo(0, 0);
    if (miembro) document.title = `${miembro.nombre} — Equipo Movimiento Molinense`;
  }, [miembro]);

  if (!miembro) {
    return <div className="min-h-screen bg-background grid place-items-center p-6 text-center"><div><h1 className="font-display text-4xl mb-4">Miembro no encontrado</h1><Link to="/equipo" className="text-primary font-bold hover:underline">Volver al equipo</Link></div></div>;
  }

  const otros = Object.entries(miembros).filter(([id]) => id !== slug).slice(0, 4);

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-secondary text-white">
        <div className="container mx-auto flex items-center justify-between py-5">
          <Link to="/" className="flex items-center gap-3"><img src="/assets/LOGO-1.png" alt="Movimiento Molinense" className="h-10 w-auto" /><span className="font-bold text-sm tracking-wide">MOVIMIENTO MOLINENSE</span></Link>
          <Link to="/equipo" className="inline-flex items-center gap-2 rounded-md border border-white/40 px-4 py-2 text-sm font-bold hover:bg-white/10">← Equipo</Link>
        </div>
      </header>

      <section className="bg-section-dark py-14 text-white sm:py-16">
        <div className="container mx-auto grid items-center gap-10 md:grid-cols-3">
          <div className="aspect-square overflow-hidden rounded-2xl ring-4 ring-primary/30 shadow-elegant"><img src={miembro.foto} alt={miembro.nombre} className="h-full w-full object-cover object-top" /></div>
          <div className="md:col-span-2">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-primary">EQUIPO MOVIMIENTO MOLINENSE 2026</p>
            <h1 className="font-display text-4xl font-black leading-tight sm:text-5xl md:text-6xl">{miembro.nombre}</h1>
            <p className="mb-5 mt-3 text-xl font-bold text-primary">{miembro.cargo}</p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/80"><span>📍 {miembro.lugar}</span><span>◉ {miembro.profesion}</span></div>
          </div>
        </div>
      </section>

      <main className="container mx-auto grid gap-10 py-14 lg:grid-cols-3 lg:py-16">
        <article className="space-y-8 lg:col-span-2">
          <div><p className="mb-2 text-xs font-bold tracking-[0.2em] text-primary">PERFIL</p><h2 className="font-display text-3xl">BIOGRAFÍA</h2><p className="mt-4 leading-relaxed text-muted-foreground">{miembro.bio}</p></div>
          <div><h2 className="font-display text-3xl">TRAYECTORIA</h2><div className="mt-5 space-y-3">{miembro.logros.map((logro, index) => <div key={logro} className="flex gap-4 border-l-4 border-primary bg-muted p-4"><span className="min-w-8 text-sm font-black text-primary">0{index + 1}</span><p className="text-sm font-medium">{logro}</p></div>)}</div></div>
        </article>
        <aside><div className="rounded-xl bg-accent p-6"><h2 className="font-display text-xl">PUNTOS DESTACADOS</h2><ul className="mt-5 space-y-3">{miembro.logros.map((logro) => <li key={logro} className="flex gap-2 text-sm"><span className="text-primary">✓</span><span>{logro}</span></li>)}</ul></div><Link to="/#unete" className="mt-6 inline-flex w-full justify-center rounded-md bg-primary px-6 py-4 text-sm font-bold uppercase tracking-wide text-white hover:bg-primary-deep">Súmate al movimiento</Link></aside>
      </main>

      <section className="bg-muted/40 py-14 sm:py-16"><div className="container mx-auto"><div className="mb-8 flex items-end justify-between gap-4"><h2 className="font-display text-2xl sm:text-3xl">CONOCE AL <span className="text-primary">RESTO DEL EQUIPO</span></h2><Link to="/equipo" className="text-sm font-bold text-primary">Ver todos →</Link></div><div className="grid grid-cols-2 gap-4 md:grid-cols-4">{otros.map(([id, persona]) => <Link key={id} to={`/equipo/${id}`} className="group"><div className="aspect-square overflow-hidden rounded-xl ring-2 ring-border group-hover:ring-primary"><img src={persona.foto} alt={persona.nombre} className="h-full w-full object-cover object-top" /></div><p className="mt-3 text-sm font-bold leading-tight">{persona.nombre}</p><p className="mt-1 text-xs text-primary">{persona.cargo}</p></Link>)}</div></div></section>
    </div>
  );
}
