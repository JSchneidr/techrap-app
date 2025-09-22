import { ContactForm } from "./ContactForm";

export const Contact = () => {
  return (
    <section id="contato" className="py-20 bg-neutral-900 text-white">
      <div className="container mx-auto px-4">
        {/* Título */}
        <h2 className="text-3xl font-bold text-center mb-2">Fale Conosco</h2>
        <p className="text-center text-gray-400 mb-12">
          Tem alguma dúvida ou precisa de um orçamento personalizado? Entre em
          contato!
        </p>

        <div className="grid md:grid-cols-2 gap-12 bg-neutral-800 p-8 rounded-xl shadow-lg ">
          {/* Informações de Contato + Horários lado a lado */}
          <div className="flex flex-col justify-center">
            <div className="flex flex-col md:flex-row md:divide-x md:divide-neutral-600">
              {/* Informações de contato */}
              <div className="flex-1 px-4 mb-6 md:mb-0">
                <h4 className="font-semibold text-lg mb-2">Entre em Contato</h4>
                <p className="text-gray-300">
                   R. José Bonifácio, 159 - Centro, Porto Feliz - SP, 18540-051
                </p>
                <p className="text-gray-300">WhatsApp: (15) 99744-9044</p>
                <p className="text-gray-300">E-mail: contato@loja.com</p>
              </div>

              {/* Horários */}
              <div className="flex-1 px-4">
                <h4 className="font-semibold text-lg mb-2">Nossos Horários</h4>
                <p>Segunda a Sexta: 9h às 18h</p>
                <p>Sábados: 9h às 16h</p>
                <p>Domingos: Fechado</p>
              </div>
            </div>
          </div> 
          {/* Formulário importado */}
          <ContactForm />

        </div>
      </div>
    </section>
  );
};
