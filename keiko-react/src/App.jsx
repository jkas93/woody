import React from "react";
import "./index.css";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ResumenPlan from "./components/ResumenPlan";
import PlanGobierno from "./components/PlanGobierno";
import Equipo from "./components/Equipo";
import Jovenes from "./components/Jovenes";
import Noticias from "./components/Noticias";
import Unete from "./components/Unete";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <ResumenPlan />
      <PlanGobierno />
      <Equipo />
      <Jovenes />
      <Noticias />
      <Unete />
      <Footer />
    </div>
  );
}

export default App;
