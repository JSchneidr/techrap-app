// src/components/AboutSection.tsx
import logo from '../assets/logo.jpg'

export const About = () => {
  return (
    <section id="sobre" className="py-20 bg-neutral-800">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-12 items-center">
          <div className="hidden md:block justify-items-end">
            <img 
              src = {logo}
              alt="TechRap" 
              className="rounded-lg shadow-2xl"
            />
          </div>
          <div className='col-span-2'>
            <h2 className="text-3xl font-bold mb-4">Sobre Nós</h2>
            <p className="text-lg leading-relaxed mb-4">
                Nascemos da paixão por tecnologia e da vontade de oferecer os melhores
                equipamentos para gamers, desenvolvedores e entusiastas.
            </p>
            <p className="text-lg leading-relaxed mb-4">
                Nossa missão é fornecer produtos de alta performance com atendimento
                especializado e focado nas necessidades de cada cliente.
            </p>
            <p className="text-lg leading-relaxed">
                Unimos tecnologia, confiança e preço justo para garantir que você tenha
                sempre a melhor experiência de compra. Com suporte direto pelo WhatsApp
                e atendimento humanizado, estamos prontos para ajudar você a encontrar
                o produto ideal para o seu dia a dia.
            </p>
            {/* ... resto do JSX ... */}
          </div>
        </div>
      </div>
    </section>
  );
};