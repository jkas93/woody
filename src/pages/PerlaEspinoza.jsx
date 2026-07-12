import React, { useEffect } from "react";
import { Link } from "react-router-dom";

const trayectoria = [
  ["LIDERAZGO", "Gestión pública comprometida", "Ha liderado propuestas enfocadas en el crecimiento económico, la estabilidad, la lucha contra la corrupción y el fortalecimiento de las instituciones."],
  ["EXPERIENCIA", "Conocimiento del Estado", "Conoce de primera mano las necesidades de los vecinos y la importancia de una gestión municipal cercana y eficiente."],
  ["VISIÓN", "Transformar La Molina", "Encabeza un equipo comprometido con devolver al distrito seguridad, oportunidades y esperanza."],
  ["PROPUESTAS", "Plan de gobierno estructurado", "Presenta soluciones para un distrito moderno, competitivo y con oportunidades para todas las familias."],
];

export default function PerlaEspinoza() {
  useEffect(() => { window.scrollTo(0, 0); document.title = "Perla Espinoza — Movimiento Molinense"; }, []);
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="container mx-auto flex items-center justify-between py-4"><Link to="/" className="flex items-center gap-3"><img src="/assets/LOGO-1.png" alt="Movimiento Molinense" className="h-10 w-auto" /><span className="text-sm font-bold">MOVIMIENTO MOLINENSE</span></Link><Link to="/" className="rounded-md border border-border px-4 py-2 text-sm font-bold hover:bg-muted">← Volver al inicio</Link></div>
      </header>

      <section className="relative overflow-hidden"><div className="absolute inset-0"><img src="/assets/perla-espinoza-mitin-la-molina.webp" alt="" className="h-full w-full object-cover opacity-25" /><div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/85 to-background" /></div><div className="container relative grid items-center gap-10 py-16 md:grid-cols-2 md:py-24"><div><p className="inline-block rounded-full bg-primary/15 px-3 py-1 text-xs font-bold tracking-[0.18em] text-primary">TRAYECTORIA</p><h1 className="mt-4 font-display text-5xl font-black leading-tight md:text-6xl">PERLA <span className="text-primary">ESPINOZA</span></h1><p className="mt-3 text-lg font-medium text-foreground/80">Candidata a la Alcaldía de La Molina 2026</p><p className="mt-6 max-w-xl leading-relaxed text-foreground/85">Líder política con experiencia en gestión pública y visión de desarrollo para La Molina. Comprometida con transformar el distrito y devolverle a los vecinos seguridad, oportunidades y esperanza.</p></div><div className="relative"><div className="absolute -inset-5 rounded-full bg-primary/15 blur-3xl" /><img src="/assets/perla-espinoza-hero.webp" alt="Perla Espinoza" className="relative mx-auto max-h-[520px] w-full max-w-md object-contain drop-shadow-2xl" /></div></div></section>

      <section className="container mx-auto max-w-5xl py-14 lg:py-16"><div className="grid gap-10 lg:grid-cols-3"><article className="space-y-5 leading-relaxed text-foreground/85 lg:col-span-2"><p className="text-xs font-bold tracking-[0.2em] text-primary">SU HISTORIA</p><h2 className="font-display text-3xl sm:text-4xl">Una visión para <span className="text-primary">La Molina</span></h2><p>Perla Espinoza propone una gestión que combine orden, cercanía y resultados. Su propuesta pone a los vecinos en el centro de las decisiones y busca recuperar espacios seguros, modernos y llenos de oportunidades.</p><p>Junto a un equipo de profesionales, impulsa un plan de trabajo basado en servicios eficientes, desarrollo local y una administración transparente.</p></article><aside className="rounded-xl bg-accent p-6"><h3 className="font-display text-xl">COMPROMISO</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">Construir una La Molina segura, ordenada y preparada para el futuro.</p><Link to="/#propuestas" className="mt-5 inline-flex text-sm font-bold text-primary">Ver plan de gobierno →</Link></aside></div></section>

      <section className="bg-muted/35 py-14 lg:py-16"><div className="container mx-auto"><div className="mb-10 text-center"><p className="text-xs font-bold tracking-[0.2em] text-primary">TRAYECTORIA Y PROPUESTA</p><h2 className="mt-2 font-display text-3xl sm:text-4xl">EXPERIENCIA PARA <span className="text-primary">TRANSFORMAR</span></h2></div><div className="grid gap-5 sm:grid-cols-2">{trayectoria.map(([etiqueta, titulo, descripcion]) => <article key={etiqueta} className="rounded-xl border border-border bg-background p-6"><p className="text-xs font-black tracking-[0.15em] text-primary">{etiqueta}</p><h3 className="mt-3 font-display text-xl">{titulo}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{descripcion}</p></article>)}</div></div></section>

      <section className="container mx-auto py-14 lg:py-16"><div className="grid gap-6 md:grid-cols-2"><img src="/assets/perla-espinoza-mitin-la-molina.webp" alt="Perla Espinoza junto a vecinos" className="h-72 w-full rounded-2xl object-cover shadow-card" /><img src="/assets/perla-espinoza-alcaldesa-la-molina.webp" alt="Retrato de Perla Espinoza" className="h-72 w-full rounded-2xl object-cover shadow-card" /></div></section>

      <section className="bg-section-dark py-14 text-center text-white"><div className="container mx-auto"><h2 className="font-display text-3xl sm:text-4xl">Sé parte del cambio para La Molina</h2><p className="mx-auto mt-4 max-w-2xl text-white/80">Súmate al equipo y construyamos un distrito con orden, seguridad y oportunidades.</p><div className="mt-8 flex flex-wrap justify-center gap-4"><Link to="/#unete" className="rounded-md bg-primary px-6 py-3 font-bold uppercase tracking-wide text-white">Únete a la campaña</Link><Link to="/equipo" className="rounded-md border border-white/40 px-6 py-3 font-bold uppercase tracking-wide hover:bg-white/10">Conoce al equipo</Link></div></div></section>
    </div>
  );
}
