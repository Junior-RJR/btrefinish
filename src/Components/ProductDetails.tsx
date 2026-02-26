import { Product, WHATSAPP_NUMBER } from '../constants';
import { motion } from 'motion/react';
import { MessageCircle, ArrowLeft } from 'lucide-react';

interface ProductDetailsProps {
  product: Product;
  onBack: () => void;
}

export default function ProductDetails({ product, onBack }: ProductDetailsProps) {
  const handleWhatsApp = () => {
    const message = encodeURIComponent(product.whatsappMessage);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-gray-500 hover:text-brand-red transition-colors mb-12 group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          Voltar para o catálogo
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="aspect-square rounded-3xl overflow-hidden bg-gray-50 border border-gray-100 shadow-2xl"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div>
              <span className="bg-brand-red/10 text-brand-red text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-4 inline-block">
                {product.category}
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-brand-dark leading-tight border-b border-gray-100 pb-6">
                {product.name}
              </h1>
            </div>

            <div className="py-4">
              <button
                onClick={handleWhatsApp}
                className="bg-brand-red text-white font-black text-xl py-5 px-12 rounded-xl hover:bg-red-700 transition-all active:scale-95 shadow-xl shadow-brand-red/30 flex items-center gap-3 uppercase tracking-tighter"
              >
                EU QUERO
                <MessageCircle className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-6 pt-8">
              <h2 className="text-2xl font-bold text-brand-dark uppercase tracking-tight">
                DESCRIÇÃO
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                {product.description}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
