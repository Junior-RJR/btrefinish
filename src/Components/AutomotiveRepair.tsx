import { motion } from 'motion/react';
import { Hammer, PaintBucket, Layers, Shield, Sparkles } from 'lucide-react';

export default function AutomotiveRepair() {
  const processes = [
    {
      title: 'Funilaria',
      icon: <Hammer className="w-8 h-8 text-brand-red" />,
      description: 'A reparação de colisões nunca foi tão fácil com nossa linha de produtos. Você realizará o trabalho de maneira eficiente e eficaz, garantindo um aumento geral na sua produtividade.',
      image: 'https://picsum.photos/seed/funilaria/600/400'
    },
    {
      title: 'Preparação',
      icon: <Layers className="w-8 h-8 text-brand-red" />,
      description: 'Com os produtos de preparação, você garante o melhor da superfície antes da pintura, obtendo um resultado final perfeito.',
      image: 'https://picsum.photos/seed/preparacao/600/400'
    },
    {
      title: 'Mascaramento',
      icon: <Shield className="w-8 h-8 text-brand-red" />,
      description: 'Nossa linha de mascaramento de alto desempenho pode ser usada em todos os processos de revestimento e reparo. Projetadas para fácil remoção e manuseio, com as fitas e papel de mascaramento, deixe seu trabalho sem vestígios de resíduos.',
      image: 'https://picsum.photos/seed/mascaramento/600/400'
    },
    {
      title: 'Pintura',
      icon: <PaintBucket className="w-8 h-8 text-brand-red" />,
      description: 'A linha de Cores Prontas BT Refinish está comprometida em oferecer resultados de alta qualidade a um preço acessível. Desenvolvida usando a mais recente tecnologia de cores, esta linha de tinta padrão original, oferece excelente cobertura com excelentes propriedades de mistura, garantindo uma pintura perfeita.',
      image: 'https://picsum.photos/seed/pintura/600/400'
    },
    {
      title: 'Polimento',
      icon: <Sparkles className="w-8 h-8 text-brand-red" />,
      description: 'Traga o brilho de volta ao seu veículo com nossos polidores. Formulado para remover arranhões leves, marcas de redemoinho e oxidação das superfícies pintadas, os produtos de acabamento BT Refinish suavizam arranhões superficiais, deixando o veículo novo.',
      image: 'https://picsum.photos/seed/polimento/600/400'
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-brand-red font-bold tracking-widest uppercase text-xs mb-2 block">
            Processos Profissionais
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-brand-dark uppercase tracking-tighter">
            REPARAÇÃO AUTOMOTIVA
          </h2>
        </div>

        <div className="space-y-24">
          {processes.map((process, idx) => (
            <motion.div
              key={process.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12 lg:gap-24`}
            >
              <div className="flex-1 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-brand-gray rounded-2xl">
                    {process.icon}
                  </div>
                  <h3 className="text-3xl font-bold text-brand-dark uppercase italic">
                    {process.title}
                  </h3>
                </div>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {process.description}
                </p>
                <div className="h-1 w-24 bg-brand-red rounded-full"></div>
              </div>

              <div className="flex-1 w-full">
                <div className="relative group">
                  <div className="absolute -inset-4 bg-brand-red/5 rounded-[2rem] group-hover:bg-brand-red/10 transition-colors duration-500"></div>
                  <div className="relative aspect-[3/2] rounded-3xl overflow-hidden shadow-2xl">
                    <img
                      src={process.image}
                      alt={process.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
