// src/components/ProductCard.tsx
import { Link } from 'react-router-dom';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <div className="bg-neutral-800 rounded-lg overflow-hidden transform transition-transform duration-100 hover:scale-105">
      <img src={product.imageUrl} alt={product.name} className="w-full h-48 object-cover" />
      <div className="p-4 flex flex-col h-48 justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white">{product.name}</h3>
          <p className="text-sm text-neutral-400 mt-1">{product.category}</p>
        </div>
        <div className="mt-4 flex justify-between items-center">
          <span className="text-xl font-bold text-green-600">R$ {product.price.toFixed(2).replace('.', ',')}</span>
          {/* Usamos Link para a navegação interna */}
          <Link 
            to={`/produtos/${product.id}`} // Rota para detalhes do produto
            className="bg-neutral-700 hover:bg-green-500 text-white text-sm font-bold py-2 px-4 rounded-full transition-colors duration-100"
          >
            Ver mais
          </Link>
        </div>
      </div>
    </div>
  );
};