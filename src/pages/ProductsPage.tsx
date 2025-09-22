// src/pages/ProductsPage.tsx

import React, { useState, useEffect, useMemo } from 'react';
import { ProductCard } from '../components/ProductCard'; // Importando o card
import type { Product } from '../types'; // Importando seu tipo

export const ProductsPage = () => {
  // 1. Estado para guardar TODOS os produtos vindos do fetch
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  
  // Estados para controlar os filtros
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todas');

  // 2. Carrega os dados do products.json quando o componente é montado
  useEffect(() => {
    fetch("/products.json") // Garanta que o products.json está na pasta /public
      .then((res) => res.json())
      .then((data: Product[]) => setAllProducts(data));
  }, []); // O array vazio [] garante que isso rode apenas uma vez

  // Extrai as categorias únicas do seu JSON para o filtro <select>
  const categories = ['Todas', ...new Set(allProducts.map(p => p.category))];

  // 3. Lógica de filtro que agora depende do estado `allProducts`
  const filteredProducts = useMemo(() => {
    return allProducts
      .filter(product =>
        selectedCategory === 'Todas' || product.category === selectedCategory
      )
      .filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
  }, [allProducts, searchTerm, selectedCategory]);

  return (
    // Aplicando a cor de fundo da sua seção
    <div className="bg-neutral-900">
      <div className="container mx-auto px-4 py-12 pt-28 min-h-screen">
        <h2 className="text-3xl font-bold text-center mb-2">Nossos Produtos</h2>
        <p className="text-center text-neutral-400 mb-12">Explore nosso catálogo completo de hardware e periféricos.</p>

        {/* --- Filtros e Busca com cores atualizadas --- */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <input
            type="text"
            placeholder="Buscar por nome..."
            className="flex-grow px-4 py-2 bg-neutral-800 border border-neutral-700 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600 text-white"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select
            className="px-4 py-2 bg-neutral-800 border border-neutral-700 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600 text-white"
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map(category => (
              <option key={category} value={category} className="bg-neutral-800">{category}</option>
            ))}
          </select>
        </div>

        {/* --- Grid de Produtos --- */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="text-center text-neutral-400 text-xl py-16">
            Nenhum produto encontrado. Tente ajustar sua busca ou filtros.
          </p>
        )}
      </div>
    </div>
  );
};