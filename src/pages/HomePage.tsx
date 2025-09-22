// src/pages/HomePage.tsx

// Importe os componentes que você já criou, usando SEUS nomes
import { Hero } from "../components/Hero";
import { Products } from "../components/Products";
import { About } from "../components/About";
import { Contact } from "../components/Contact";

export const HomePage = () => {
  return (
    // Usamos um Fragment (<>) para agrupar os elementos
    <>
      <Hero />
      <Products />
      <About />
      <Contact />
    </>
  );
};