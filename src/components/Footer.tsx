import { FaWhatsapp, FaInstagram, FaFacebook } from "react-icons/fa";

export const Footer = () => {
  return (
    <footer className="bg-neutral-900 text-gray-400">
      <div className="container mx-auto px-4 py-8">
        {/* Redes sociais */}
        <div className="flex justify-center space-x-6 text-2xl mb-6">
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-pink-500 transition"
          >
            <FaInstagram />
          </a>
          <a
            href="https://wa.me/5511999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-green-500 transition"
          >
            <FaWhatsapp />
          </a>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-500 transition"
          >
            <FaFacebook />
          </a>
        </div>

        {/* Linha divisória */}
        <div className="border-t border-neutral-700 my-4"></div>

        {/* Copyright */}
        <p className="text-center text-sm">
          © {new Date().getFullYear()} Tech Rap. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
};
