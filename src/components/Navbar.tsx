// src/components/Navbar.tsx

import { useState } from "react";
import { Link, NavLink } from "react-router-dom"; // 1. Importando o Link e NavLink
import logoHorizontal from '../assets/logo-horizontal.png';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Função para fechar o menu ao clicar em um link
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="bg-black text-white fixed top-0 left-0 right-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* LOGO: Altura controlada e link para a Home */}
          <Link to="/" onClick={closeMenu}>
            <img src={logoHorizontal} alt="Logo da TechRap" className="h-12 w-auto" />
          </Link>

          {/* NAVEGAÇÃO DESKTOP: Usando NavLink para estilo ativo */}
          <div className="hidden md:flex items-center space-x-8"> {/* 2. Corrigido para space-x-8 */}
            <NavLink to="/" className={({ isActive }) => isActive ? "text-green-500" : "hover:text-green-600"}>Home</NavLink>
            <NavLink to="/produtos" className={({ isActive }) => isActive ? "text-green-500" : "hover:text-green-600"}>Produtos</NavLink>
            <NavLink to="/#sobre" className="hover:text-green-600">Sobre</NavLink>
            <NavLink to="/#contato" className="hover:text-green-600">Contato</NavLink>
          </div>

          {/* BOTÃO MOBILE */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="focus:outline-none p-2"
              aria-label="Abrir menu"
            >
              {isOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg> // Ícone X
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" /></svg> // Ícone Hambúrguer
              )}
            </button>
          </div>
        </div>
      </div>

      {/* MENU MOBILE: Corrigido e usando Link */}
      {isOpen && (
        <div className="md:hidden px-4 pt-2 pb-4 space-y-2 bg-neutral-900 border-t border-neutral-800">
          <Link to="/" className="block hover:bg-neutral-800 rounded px-3 py-2" onClick={closeMenu}>Home</Link>
          <Link to="/produtos" className="block hover:bg-neutral-800 rounded px-3 py-2" onClick={closeMenu}>Produtos</Link>
          <Link to="/#sobre" className="block hover:bg-neutral-800 rounded px-3 py-2" onClick={closeMenu}>Sobre</Link>
          <Link to="/#contato" className="block hover:bg-neutral-800 rounded px-3 py-2" onClick={closeMenu}>Contato</Link>
        </div>
      )}
    </nav>
  );
};