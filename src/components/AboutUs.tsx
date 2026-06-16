import { motion } from 'motion/react';
import { Sun, Leaf, ShieldCheck, Factory, CheckCircle2, Sprout, ChefHat, Globe } from 'lucide-react';

export default function AboutUs() {
  const pillars = [
    {
      icon: Sun,
      title: 'Ecología',
      description: 'Energía solar y proceso 100% sostenible que respeta nuestro entorno y reduce la huella de carbono.'
    },
    {
      icon: Factory,
      title: 'Eficiencia',
      description: 'Ahorro energético y mayor rendimiento en nuestras instalaciones modernas y tecnológicas.'
    },
    {
      icon: ShieldCheck,
      title: 'Sanidad',
      description: 'Instalaciones limpias y estrictamente controladas para garantizar la máxima inocuidad de nuestras harinas.'
    }
  ];

  const badges = [
    { icon: Leaf, label: "100% Natural", desc: "Sin aditivos ni conservantes" },
    { icon: Sprout, label: "Vegano", desc: "De origen vegetal" },
    { icon: ChefHat, label: "Versátil", desc: "Ideal para la cocina diaria" },
    { icon: Globe, label: "Colombiano", desc: "Apoyamos nuestro campo" }
  ];

  return (
    <section id="nosotros" className="py-24 bg-stone-50 overflow-hidden relative">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Text Content */}
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-sm font-bold text-green-700 tracking-widest uppercase mb-4 flex items-center gap-2">
                <Leaf className="w-4 h-4" />
                Sobre Nosotros
              </h2>
              <h3 className="text-4xl md:text-5xl font-display font-bold text-stone-900 mb-6 leading-tight">
                Tecnología que garantiza <br/> <span className="text-green-600">calidad superior.</span>
              </h3>
              <p className="text-stone-600 text-lg mb-8 leading-relaxed">
                En Agro Nova Foods integramos las mejores prácticas agrícolas con tecnología de vanguardia para ofrecer harinas de la más alta calidad: con un proceso de secado eficiente, ecológico y con los mejores estándares de sanidad.
              </p>

              <div className="space-y-5 mb-10">
                {[
                  'Secado uniforme que conserva los nutrientes intactos de la yuca y el plátano.',
                  'Instalaciones diseñadas específicamente para asegurar la inocuidad del producto.',
                  'Proceso minuciosamente controlado que asegura una harina del más alto nivel.'
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="mt-1 w-6 h-6 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                    </div>
                    <p className="text-stone-700 font-medium leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Cards/Images */}
          <div className="lg:w-1/2 grid sm:grid-cols-2 gap-6 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-green-200/50 rounded-full blur-[100px] -z-10"></div>
            
            <div className="space-y-6 pt-12">
              <motion.div 
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
                className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-stone-200/50 border border-stone-100"
              >
                <div className="w-14 h-14 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
                  {(() => {
                    const Icon = pillars[0].icon;
                    return <Icon className="w-7 h-7" />;
                  })()}
                </div>
                <h4 className="text-xl font-bold text-stone-900 mb-3">{pillars[0].title}</h4>
                <p className="text-stone-500 leading-relaxed text-[15px]">{pillars[0].description}</p>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}
                className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-stone-200/50 border border-stone-100"
              >
                <div className="w-14 h-14 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
                  {(() => {
                    const Icon = pillars[2].icon;
                    return <Icon className="w-7 h-7" />;
                  })()}
                </div>
                <h4 className="text-xl font-bold text-stone-900 mb-3">{pillars[2].title}</h4>
                <p className="text-stone-500 leading-relaxed text-[15px]">{pillars[2].description}</p>
              </motion.div>
            </div>

            <div className="space-y-6">
              <motion.div 
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
                className="bg-[#112d1b] p-8 rounded-[2.5rem] shadow-xl text-white relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-green-600/30 rounded-bl-full blur-2xl"></div>
                <div className="w-14 h-14 bg-white/10 text-white rounded-2xl flex items-center justify-center mb-6 backdrop-blur-sm relative z-10">
                  {(() => {
                    const Icon = pillars[1].icon;
                    return <Icon className="w-7 h-7" />;
                  })()}
                </div>
                <h4 className="text-xl font-bold mb-3 relative z-10">{pillars[1].title}</h4>
                <p className="text-green-100/80 leading-relaxed text-[15px] relative z-10">{pillars[1].description}</p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }}
                className="h-[260px] rounded-[2.5rem] overflow-hidden shadow-lg border-4 border-white"
              >
                <img 
                  src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=800&auto=format&fit=crop" 
                  alt="Agro Nova Instalaciones" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Value Badges */}
        <motion.div 
           initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.5 }}
           className="my-24 pt-12 border-t border-stone-200 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4"
        >
          {badges.map((badge, i) => (
            <div key={i} className="flex flex-col items-center text-center gap-3 group">
              <div className="w-16 h-16 bg-white shadow-md shadow-stone-200 text-green-700 rounded-[1.5rem] flex items-center justify-center group-hover:-translate-y-1 transition-transform rotate-3 group-hover:rotate-0 border border-stone-100">
                <badge.icon className="w-8 h-8" strokeWidth={1.5} />
              </div>
              <div>
                <h5 className="font-bold text-stone-900 mb-1">{badge.label}</h5>
                <p className="text-stone-500 text-sm">{badge.desc}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Packaging Photos Section */}
        <div className="pt-16 pb-12">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-sm font-bold text-green-700 tracking-widest uppercase mb-4">Fotos Empaque</h2>
              <h3 className="text-3xl md:text-4xl font-display font-bold text-stone-900 mb-6">
                Presentaciones de <span className="text-green-600">Alta Calidad</span>
              </h3>
              <p className="text-stone-600 text-lg">
                Descubre cómo empacamos nuestros productos con los más altos estándares, 
                ideales tanto para consumo final como para requerimientos industriales.
              </p>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white p-4 rounded-[2.5rem] shadow-xl shadow-stone-200/50 border border-stone-100 flex flex-col group overflow-hidden"
            >
              <div className="overflow-hidden rounded-[2rem] aspect-[3/4]">
                <img 
                  src="https://assets.aistudio.google.com/970bcdefecbcd8b9/e7da003ccbe34c9e.jpg" 
                  alt="Harina de Yuca Empaque" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white p-4 rounded-[2.5rem] shadow-xl shadow-stone-200/50 border border-stone-100 flex flex-col group overflow-hidden md:-translate-y-8"
            >
              <div className="overflow-hidden rounded-[2rem] aspect-[3/4]">
                <img 
                  src="https://assets.aistudio.google.com/970bcdefecbcd8b9/8b964951de276a31.jpg" 
                  alt="Harina de Plátano Empaque" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-white p-4 rounded-[2.5rem] shadow-xl shadow-stone-200/50 border border-stone-100 flex flex-col group overflow-hidden"
            >
              <div className="overflow-hidden rounded-[2rem] aspect-[3/4]">
                <img 
                  src="https://assets.aistudio.google.com/970bcdefecbcd8b9/6f7ec017ab4ca638.jpg" 
                  alt="Soluciones Industriales Empaque" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 object-top"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
