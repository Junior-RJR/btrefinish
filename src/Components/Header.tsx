import React from 'react';
import { Menu, X, Paintbrush } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  onNavigate: (view: 'home' | 'all-products' | 'docs') => void;
}

export default function Header({ onNavigate }: HeaderProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  const scrollToContact = () => {
    onNavigate('home');
    setTimeout(() => {
      const footer = document.getElementById('contato');
      footer?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const navItems = [
    { name: 'Home', action: () => onNavigate('home') },
    { name: 'Produtos', action: () => onNavigate('all-products') },
    { name: 'Contato', action: scrollToContact },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-brand-dark/95 backdrop-blur-sm text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <button 
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <div className="bg-brand-red p-2 rounded-lg">
              <Paintbrush className="w-6 h-6" />
            </div>
            <span className="text-2xl font-bold tracking-tighter italic">
              BT<span className="text-brand-red">REFINISH</span>
            </span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={item.action}
                className="text-sm font-medium hover:text-brand-red transition-colors uppercase tracking-widest"
              >
                {item.name}
              </button>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md hover:bg-white/10 transition-colors"
            >
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-brand-dark border-t border-white/10 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => {
                    item.action();
                    setIsOpen(false);
                  }}
                  className="block w-full text-left px-3 py-4 text-base font-medium hover:bg-brand-red/10 hover:text-brand-red transition-all rounded-lg"
                >
                  {item.name}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
