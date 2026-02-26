import { CheckCircle2, ShieldCheck, Zap, Award } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  const features = [
    {
      icon: <ShieldCheck className="w-8 h-8 text-brand-red" />,
      title: 'Qualidade Premium',
      description: 'Produtos desenvolvidos com as melhores matérias-primas do mercado global.'
    },
    {
      icon: <Zap className="w-8 h-8 text-brand-red" />,
      title: 'Alta Produtividade',
      description: 'Fórmulas otimizadas para secagem rápida e fácil aplicação em qualquer ambiente.'
    },
    {
      icon: <Award className="w-8 h-8 text-brand-red" />,
      title: 'Padrão Original',
      description: 'Fidelidade de cor e acabamento que seguem rigorosamente os padrões das montadoras.'
    }
  ];

  return (
    <section id="sobre" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-brand-red font-bold tracking-widest uppercase text-xs mb-2 block">
              Quem Somos
            </span>
            <h2 className="section-title">EXCELÊNCIA EM REPINITURA AUTOMOTIVA</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              A BT Refinish nasceu da paixão pelo acabamento perfeito. Somos especialistas em fornecer soluções completas para o setor de reparação automotiva, unindo tecnologia de ponta e suporte técnico especializado.
            </p>
            <div className="space-y-4 mb-10">
              {['Mais de 10 anos de mercado', 'Suporte técnico especializado', 'Logística rápida em todo Brasil'].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-red" />
                  <span className="font-semibold text-brand-dark">{item}</span>
                </div>
              ))}
            </div>
            <button className="btn-primary">
              Saiba mais sobre nossa história
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://picsum.photos/seed/workshop/800/800"
                alt="Workshop"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 glass-card p-8 rounded-2xl hidden md:block max-w-xs">
              <p className="text-brand-dark font-bold text-xl mb-2 italic">"A cor que você imagina, com a proteção que você precisa."</p>
              <p className="text-gray-500 text-sm">— Equipe BT Refinish</p>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-32">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ delay: idx * 0.2 }}
              className="text-center p-8 rounded-3xl hover:bg-brand-gray transition-colors group"
            >
              <div className="bg-brand-gray group-hover:bg-white p-4 rounded-2xl inline-block mb-6 transition-colors shadow-sm">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-brand-dark mb-4">{feature.title}</h3>
              <p className="text-gray-500 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
