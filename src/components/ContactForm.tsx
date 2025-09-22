import React from "react";

export const ContactForm = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Mensagem enviada! (Funcionalidade a ser implementada)");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="nome" className="block mb-1 text-sm font-medium">
          Nome
        </label>
        <input
          id="nome"
          type="text"
          required
          className="w-full px-4 py-3 rounded-md bg-neutral-700 text-white border border-neutral-600 focus:ring-2 focus:ring-green-500 outline-none"
          placeholder="Seu nome"
        />
      </div>

      <div>
        <label htmlFor="email" className="block mb-1 text-sm font-medium">
          E-mail
        </label>
        <input
          id="email"
          type="email"
          required
          className="w-full px-4 py-3 rounded-md bg-neutral-700 text-white border border-neutral-600 focus:ring-2 focus:ring-green-500 outline-none"
          placeholder="seu@email.com"
        />
      </div>

      <div>
        <label htmlFor="mensagem" className="block mb-1 text-sm font-medium">
          Mensagem
        </label>
        <textarea
          id="mensagem"
          rows={5}
          required
          className="w-full px-4 py-3 rounded-md bg-neutral-700 text-white border border-neutral-600 focus:ring-2 focus:ring-green-500 outline-none resize-none"
          placeholder="Digite sua mensagem..."
        ></textarea>
      </div>

      <button
        type="submit"
        className="w-full bg-green-500 hover:bg-green-50 text-white hover:text-green-500 font-bold py-3 px-6 rounded-md transition duration-100"
      >
        Enviar Mensagem
      </button>
    </form>
  );
};
