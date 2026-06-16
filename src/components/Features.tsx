import { motion } from 'motion/react';
import { Leaf, ShieldCheck, Truck, Lightbulb } from 'lucide-react';

export default function Features() {
  const features = [
    {
      title: "Productos Naturales",
      description: "Alimentos frescos y saludables directo del campo.",
      icon: Leaf,
    },
    {
      title: "Sostenibilidad",
      description: "Prácticas agrícolas responsables con el medio ambiente.",
      icon: ShieldCheck,
    },
    {
      title: "Cadena Confiable",
      description: "Trazabilidad y transparencia desde el origen hasta tu mesa.",
      icon: Truck,
    },
    {
      title: "Innovación",
      description: "Tecnología y soluciones modernas para una agricultura inteligente.",
      icon: Lightbulb,
    }
  ];

  return (
    <section className="py-24 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-[1fr_1fr] gap-16 lg:gap-24 items-start">
        {/* Left Column */}
        <div className="max-w-xl">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-[#14291c] mb-6 leading-tight">
            Agro Nova Foods
          </h2>
          <h3 className="text-2xl md:text-3xl font-display text-stone-800 mb-8 leading-snug">
            Innovación que nutre, <br className="hidden md:block" />
            <span className="text-green-600 font-semibold">sostenibilidad que transforma.</span>
          </h3>
          <p className="text-stone-600 text-lg mb-12 leading-relaxed">
            Conectamos el campo con la mesa a través de productos agrícolas de alta calidad, 
            cultivados con innovación y responsabilidad.
          </p>

          <div className="bg-[#112d1b] text-white p-6 md:p-8 rounded-[2rem] flex items-center gap-6 shadow-xl shadow-green-900/10">
            <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center shrink-0">
              <Leaf className="w-7 h-7 text-green-400 fill-green-400/20" />
            </div>
            <p className="text-lg font-medium leading-tight">
              Nuestro compromiso es<br />
              alimentar un <span className="text-green-400">mundo mejor.</span>
            </p>
          </div>
        </div>

        {/* Right Column - Feature List */}
        <div className="space-y-10 lg:pl-12 pt-4">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="flex gap-6 items-start"
            >
              <div className="w-14 h-14 rounded-full bg-white border border-stone-200 shadow-sm flex items-center justify-center shrink-0 text-green-600">
                <feature.icon className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <div>
                <h4 className="text-xl font-bold text-stone-900 mb-2">{feature.title}</h4>
                <p className="text-stone-500 leading-relaxed text-[15px]">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
