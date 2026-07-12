import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import Header from "./components/Header";
import Hero from "./components/Hero";
import PlanGobierno from "./components/PlanGobierno";
import Equipo from "./components/Equipo";
import Jovenes from "./components/Jovenes";
import Noticias from "./components/Noticias";
import Footer from "./components/Footer";
import PerlaEspinoza from "./pages/PerlaEspinoza";
import MiembroEquipo from "./pages/MiembroEquipo";

function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <PlanGobierno />
      <Equipo />
      <Jovenes />
      <Noticias />
      <Footer />
    </div>
  );
}

function EquipoPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">
        <Equipo />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/equipo" element={<EquipoPage />} />
        <Route path="/perla-espinoza" element={<PerlaEspinoza />} />
        <Route path="/equipo/:slug" element={<MiembroEquipo />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
