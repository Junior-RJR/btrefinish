import React from 'react';
import { DOCUMENTS } from '../constants';
import { motion, AnimatePresence } from 'motion/react';
import { Search, FileText, ExternalLink } from 'lucide-react';

export default function TechnicalDocuments() {
  const [searchTerm, setSearchTerm] = React.useState('');

  const filteredDocs = DOCUMENTS.filter(doc => 
    doc.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="py-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-brand-dark mb-4 uppercase tracking-tight">
            Boletim Técnico
          </h2>
          <div className="max-w-md mx-auto relative mt-8">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Digite sua pesquisa"
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredDocs.map((doc) => (
              <motion.div
                key={doc.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex flex-col items-center text-center p-6 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all group"
              >
                <div className="relative mb-4">
                  <FileText className="w-16 h-16 text-brand-red/20 group-hover:text-brand-red/30 transition-colors" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-[10px] font-bold text-brand-red bg-white px-1 rounded border border-brand-red">PDF</span>
                  </div>
                </div>
                
                <div className="h-1 w-full bg-brand-red/10 mb-4 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-red w-1/4 group-hover:w-full transition-all duration-500"></div>
                </div>

                <h3 className="text-sm font-semibold text-brand-dark mb-6 line-clamp-3 h-12">
                  {doc.title}
                </h3>

                <a
                  href={doc.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-brand-red text-white font-bold rounded-lg hover:bg-red-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-brand-red/20"
                >
                  Abrir
                  <ExternalLink className="w-4 h-4" />
                </a>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredDocs.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 italic">Nenhum documento encontrado.</p>
          </div>
        )}
      </div>
    </section>
  );
}
