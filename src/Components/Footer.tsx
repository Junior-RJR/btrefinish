import React from 'react';
import { Instagram, Facebook, Mail, Phone, MapPin, Paintbrush } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: 'home' | 'all-products' | 'docs') => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Obrigado por se inscrever! Em breve você receberá nossas novidades.');
    (e.target as HTMLFormElement).reset();
  };

  return (
    <footer id="contato" className="bg-brand-dark text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Newsletter Section */}
        <div className="bg-brand-red/10 border border-brand-red/20 rounded-3xl p-8 md:p-12 mb-24 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-md">
            <h3 className="text-3xl font-bold mb-2 uppercase italic tracking-tighter">Newsletter</h3>
            <p className="text-gray-400">Assine e receba ofertas exclusivas por e-mail.</p>
          </div>
          <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <input
              required
              type="text"
              placeholder="Nome*"
              className="bg-white/5 border border-white/10 rounded-xl py-4 px-6 outline-none focus:ring-2 focus:ring-brand-red transition-all w-full sm:w-64"
            />
            <input
              required
              type="email"
              placeholder="Email*"
              className="bg-white/5 border border-white/10 rounded-xl py-4 px-6 outline-none focus:ring-2 focus:ring-brand-red transition-all w-full sm:w-64"
            />
            <button type="submit" className="bg-brand-red hover:bg-red-700 text-white font-bold py-4 px-8 rounded-xl transition-all uppercase tracking-widest">
              Enviar
            </button>
          </form>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-brand-red p-2 rounded-lg">
                <Paintbrush className="w-6 h-6" />
              </div>
              <span className="text-2xl font-bold tracking-tighter italic">
                BT<span className="text-brand-red">REFINISH</span>
              </span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Sua parceira definitiva em repintura automotiva. Qualidade, tecnologia e inovação para o seu negócio.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-white/5 hover:bg-brand-red transition-all rounded-lg">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-white/5 hover:bg-brand-red transition-all rounded-lg">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 uppercase tracking-widest">Links Rápidos</h4>
            <ul className="space-y-4 text-gray-400">
              <li><button onClick={() => onNavigate('home')} className="hover:text-brand-red transition-colors">Home</button></li>
              <li><button onClick={() => onNavigate('all-products')} className="hover:text-brand-red transition-colors">Produtos</button></li>
              <li><button onClick={() => onNavigate('home')} className="hover:text-brand-red transition-colors">Sobre Nós</button></li>
              <li><button onClick={() => onNavigate('docs')} className="hover:text-brand-red transition-colors">FISPQ</button></li>
              <li><button onClick={() => onNavigate('docs')} className="hover:text-brand-red transition-colors">Boletim Técnico</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 uppercase tracking-widest">Contato</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-red shrink-0" />
                <span>São Paulo, SP - Brasil</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-red shrink-0" />
                <span>(11) 2596-6672</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-red shrink-0" />
                <span>vendas@btrefinish.com.br</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 uppercase tracking-widest">Mídia Social</h4>
            <p className="text-gray-400 mb-6 text-sm">Veja abaixo onde você pode nos encontrar.</p>
            <div className="flex gap-4">
              <a href="#" className="p-3 bg-white/5 hover:bg-brand-red transition-all rounded-xl">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="p-3 bg-white/5 hover:bg-brand-red transition-all rounded-xl">
                <Facebook className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center text-gray-500 text-sm space-y-2">
          <p>© {new Date().getFullYear()} BT Refinish. Todos os direitos reservados.</p>
          <p>
            Feito por{' '}
            <a 
              href="https://kjrdesenvolvimentos.com.br" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-brand-red transition-colors font-medium"
            >
              KJR Desenvolvimentos
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
