// src/pages/ProductDetailPage.tsx

import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import type { Product } from '../types';

export const ProductDetailPage = () => {
  // O hook useParams nos dá acesso aos parâmetros da URL.
  // O nome 'productId' deve ser o mesmo que definimos na rota (:productId)
  const { productId } = useParams<{ productId: string }>();
  
  const [product, setProduct] = useState<Product | null | undefined>(null); // null: carregando, undefined: não encontrado
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log('ID da URL: ', productId)
    fetch('/products.json')
      .then(res => res.json())
      .then((data: Product[]) => {
        // Encontra o produto no array.
        // É importante converter productId para número, pois ele vem da URL como string.
        console.log('Dados recebidos do JSON: ', data)
        const foundProduct = data.find(p => p.id === Number(productId));
        console.log('Produto encontrado: ', foundProduct)
        setProduct(foundProduct);
      })
      .catch(error => {
        console.error("Erro ao buscar produtos:", error);
        setProduct(undefined); // Marca como não encontrado em caso de erro
      })
      .finally(() => {
        setLoading(false); // Termina o carregamento
      });
  }, [productId]); // O efeito roda novamente se o productId na URL mudar

  // Estado de Carregamento
  if (loading) {
    return <div className="text-center py-40 min-h-screen">Carregando detalhes do produto...</div>;
  }

  // Estado de Produto Não Encontrado
  if (!product) {
    return (
      <div className="text-center py-40 min-h-screen">
        <h2 className="text-3xl font-bold mb-4">Produto não encontrado</h2>
        <p className="text-neutral-400 mb-8">O produto que você está procurando não existe ou foi removido.</p>
        <Link to="/produtos" className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-full transition-colors">
          Voltar para a loja
        </Link>
      </div>
    );
  }

  // Renderização do Produto Encontrado
  return (
    <div className='bg-neutral-900'>
        <div className="container mx-auto px-4 py-12 pt-28 min-h-screen">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            {/* Coluna da Imagem */}
            <div>
            <img src={product.imageUrl} alt={product.name} className="w-full h-auto rounded-lg shadow-lg" />
            </div>

            {/* Coluna de Detalhes */}
            <div className="flex flex-col">
            <p className="text-green-500 font-semibold">{product.category}</p>
            <h1 className="text-4xl font-bold my-2">{product.name}</h1>
            <span className="text-4xl font-bold text-green-600 my-4">
                R$ {product.price.toFixed(2).replace('.', ',')}
            </span>
            
            <div className="text-neutral-300 my-4 space-y-2">
                <p>{product.description}</p>
            </div>

            {/* Botão de Ação */}
            <div className="mt-6">
                <a 
                href={`https://wa.me/5515997449044?text=Olá! Tenho interesse no produto: ${product.name}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full md:w-auto text-center bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-8 rounded-full text-lg transition-colors duration-200 inline-block"
                >
                Comprar pelo WhatsApp
                </a>
            </div>

            <div className="mt-8">
                <Link to="/produtos" className="text-neutral-400 hover:text-white transition-colors">
                &larr; Voltar para todos os produtos
                </Link>
            </div>
            </div>
        </div>
        </div>
    </div>
  );
};