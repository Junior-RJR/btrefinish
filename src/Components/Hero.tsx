import { motion } from 'motion/react';
import { ArrowRight, ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-brand-dark">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/seed/car-paint/1920/1080?blur=2"
          alt="Automotive Refinishing"
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/80 via-transparent to-brand-dark"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-brand-red/20 text-brand-red text-xs font-bold tracking-widest uppercase mb-6 border border-brand-red/30">
            Alta Performance Automotiva
          </span>
          <h1 className="text-5xl md:text-8xl font-bold text-white mb-6 tracking-tighter">
            O ACABAMENTO <br />
            <span className="text-brand-red italic">QUE SEU CARRO MERECE</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Tintas, vernizes e complementos de padrão original para profissionais que não aceitam nada menos que a perfeição.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#produtos" className="btn-primary w-full sm:w-auto text-lg px-8">
              Ver Catálogo <ArrowRight className="w-5 h-5" />
            </a>
            <a href="#sobre" className="w-full sm:w-auto py-3 px-8 rounded-lg border border-white/20 text-white font-semibold hover:bg-white/10 transition-all">
              Conheça a BT Refinish
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
      >
        <ChevronDown className="w-8 h-8" />
      </motion.div>
    </section>
  );
}
