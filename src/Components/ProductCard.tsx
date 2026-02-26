import React from 'react';
import { MessageCircle, Info } from 'lucide-react';
import { Product, WHATSAPP_NUMBER } from '../constants';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
  key?: string;
}

export default function ProductCard({ product }: ProductCardProps) {
  const handleWhatsApp = (e: React.MouseEvent) => {
    e.stopPropagation();
    const message = encodeURIComponent(product.whatsappMessage);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 flex flex-col h-full"
    >
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-brand-dark/80 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-widest">
            {product.category}
          </span>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-brand-dark mb-2 group-hover:text-brand-red transition-colors">
          {product.name}
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-grow">
          {product.description}
        </p>
        
        <div className="flex flex-col gap-2 mt-auto">
          <button
            onClick={handleWhatsApp}
            className="btn-primary w-full"
          >
            <MessageCircle className="w-5 h-5" />
            Saiba Mais
          </button>
          <button className="flex items-center justify-center gap-2 text-xs font-bold text-gray-400 hover:text-brand-dark transition-colors py-2 uppercase tracking-widest">
            <Info className="w-4 h-4" />
            Ficha Técnica
          </button>
        </div>
      </div>
    </motion.div>
  );
}
