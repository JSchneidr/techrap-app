import { useEffect, useState } from "react";
import type {Product} from '../types'
import { ProductCard } from '../components/ProductCard'; // Importando o card

export const Products = () => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch("/products.json")
      .then((res) => res.json())
      .then((data: Product[]) => setProducts(data.slice(0, 4)));
  }, []);

  //const phoneNumber = "5515997449044"; // número do cliente no formato internacional

  return (
   <section id="produtos" className="py-20 bg-neutral-900">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-2">Nossos Produtos em Destaque</h2>
        <p className="text-center text-neutral-400 mb-12">Qualidade e performance que você pode confiar.</p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center mt-12">
           <a href="/produtos" className="bg-green-500 hover:bg-green-50 text-white hover:text-green-500 hover:border-grren-500 font-bold py-3 px-8 rounded-full text-lg transition duration-100">
             Ver todos os produtos
           </a>
        </div>
      </div>
    </section>
  );
}
