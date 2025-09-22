// src/components/Hero.tsx
import backgroundImagem from '../assets/hero-background.png'

export const Hero = () => {
  return (
    <section 
      id="home" 
      className="relative flex items-center justify-center h-screen bg-cover bg-center"
      style={{ 
        backgroundImage: `url(${backgroundImagem})`, 
     }}
    >
      {/* Overlay escuro para melhor legibilidade do texto */}
      <div className="absolute inset-0 bg-black opacity-60"></div>

      <div className="relative z-10 text-center px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
          A Tecnologia que Impulsiona seu Futuro
        </h1>
        <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
          Encontre os melhores componentes, periféricos e computadores montados para performance máxima.
        </p>
        <a 
          href="/produtos" 
          className="bg-green-600 hover:bg-green-50 text-white hover:text-green-500 font-bold py-3 px-8 rounded-full text-lg transition duration-100"
        >
          Ver Produtos
        </a>
      </div>
    </section>
  );
};