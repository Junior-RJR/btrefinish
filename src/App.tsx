import React from 'react';
import Header from './Components/Header';
import Hero from './Components/Hero';
import Produtos from './Components/Produtos';
import About from './Components/About';
import Footer from './Components/Footer';
import TechnicalDocuments from './Components/TechnicalDocuments';
import ProductDetails from './Components/ProductDetails';
import AutomotiveRepair from './Components/AutomotiveRepair';
import { motion, AnimatePresence } from 'motion/react';
import { Product } from './constants';

type View = 'home' | 'all-products' | 'product-details' | 'docs';

export default function App() {
  const [currentView, setCurrentView] = React.useState<View>('home');
  const [selectedProduct, setSelectedProduct] = React.useState<Product | null>(null);

  const navigateTo = (view: View, product: Product | null = null) => {
    setCurrentView(view);
    if (product) setSelectedProduct(product);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header onNavigate={(view) => navigateTo(view)} />
      
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {currentView === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Hero />
              <About />
              <AutomotiveRepair />
              <Produtos 
                featuredOnly 
                onSelectProduct={(p) => navigateTo('product-details', p)}
                onViewAll={() => navigateTo('all-products')}
              />
            </motion.div>
          )}

          {currentView === 'all-products' && (
            <motion.div
              key="all-products"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <Produtos 
                onSelectProduct={(p) => navigateTo('product-details', p)}
              />
            </motion.div>
          )}

          {currentView === 'product-details' && selectedProduct && (
            <motion.div
              key="product-details"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
            >
              <ProductDetails 
                product={selectedProduct} 
                onBack={() => navigateTo('all-products')}
              />
            </motion.div>
          )}

          {currentView === 'docs' && (
            <motion.div
              key="docs"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <TechnicalDocuments />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer onNavigate={(view) => navigateTo(view)} />
    </div>
  );
}
