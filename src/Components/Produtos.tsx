import React from 'react';
import { PRODUCTS, Product } from '../constants';
import ProductCard from './ProductCard';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, LayoutGrid } from 'lucide-react';

interface ProdutosProps {
  featuredOnly?: boolean;
  onSelectProduct: (product: Product) => void;
  onViewAll?: () => void;
}

export default function Produtos({ featuredOnly, onSelectProduct, onViewAll }: ProdutosProps) {
  const [filter, setFilter] = React.useState('Todos');
  const [searchTerm, setSearchTerm] = React.useState('');

  const categories = ['Todos', ...new Set(PRODUCTS.map(p => p.category))];

  const filteredProducts = PRODUCTS.filter(p => {
    const matchesCategory = filter === 'Todos' || p.category === filter;
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         p.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFeatured = featuredOnly ? p.featured : true;
    return matchesCategory && matchesSearch && matchesFeatured;
  });

  return (
    <section id="produtos" className={`py-24 ${featuredOnly ? 'bg-brand-gray' : 'bg-white pt-32'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
          <div>
            <span className="text-brand-red font-bold tracking-widest uppercase text-xs mb-2 block">
              {featuredOnly ? 'Destaques' : 'Nosso Catálogo'}
            </span>
            <h2 className="section-title mb-0">
              {featuredOnly ? 'PRINCIPAIS PRODUTOS' : 'TODOS OS PRODUTOS'}
            </h2>
          </div>

          {!featuredOnly && (
            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Buscar produto..."
                  className="pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none w-full sm:w-64 transition-all"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <select
                  className="pl-10 pr-8 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none appearance-none w-full sm:w-48 transition-all cursor-pointer"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <div key={product.id} onClick={() => onSelectProduct(product)} className="cursor-pointer">
                <ProductCard product={product} />
              </div>
            ))}
          </AnimatePresence>
        </motion.div>

        {featuredOnly && onViewAll && (
          <div className="mt-16 text-center">
            <button 
              onClick={onViewAll}
              className="inline-flex items-center gap-2 text-brand-dark font-bold hover:text-brand-red transition-colors group"
            >
              <LayoutGrid className="w-5 h-5" />
              VER TODOS OS PRODUTOS
              <div className="h-px w-8 bg-brand-dark group-hover:bg-brand-red transition-colors ml-2"></div>
            </button>
          </div>
        )}

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg italic">Nenhum produto encontrado para sua busca.</p>
          </div>
        )}
      </div>
    </section>
  );
}
