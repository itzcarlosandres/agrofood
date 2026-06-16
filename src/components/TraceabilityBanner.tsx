import { motion } from 'motion/react';
import { Sprout, SunMedium, PackageCheck, Truck } from 'lucide-react';

export default function TraceabilityBanner() {
  const steps = [
    { icon: Sprout, label: "Siembra" },
    { icon: SunMedium, label: "Cosecha" },
    { icon: PackageCheck, label: "Empaque" },
    { icon: Truck, label: "Distribución" },
  ];

  return (
    <section className="pb-24 pt-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-[#112d1b] rounded-[2.5rem] p-8 md:p-12 lg:p-16 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-24 overflow-hidden relative shadow-xl shadow-green-900/10">
        
        {/* Background Accent */}
        <div className="absolute right-0 top-0 w-1/2 h-full bg-green-800/10 rounded-l-full blur-3xl mix-blend-screen pointer-events-none"></div>

        {/* Text Content */}
        <div className="lg:w-1/3 text-white relative z-10 w-full text-center lg:text-left">
          <h2 className="text-3xl font-display font-medium mb-4">Trazabilidad</h2>
          <p className="text-green-100/80 mb-8 text-[15px] leading-relaxed mx-auto lg:mx-0 max-w-sm">
            Conoce el origen de nuestros productos en cada paso del camino.
          </p>
          <button className="px-8 py-3.5 bg-white text-green-950 rounded-full font-medium hover:bg-stone-50 transition-colors w-full sm:w-auto">
            Rastrear producto
          </button>
        </div>

        {/* Timeline */}
        <div className="lg:w-2/3 w-full relative z-10">
          <div className="flex justify-between relative max-w-2xl mx-auto">
            {/* Connecting Lines */}
            <div className="absolute top-8 left-8 right-8 h-[1px] bg-green-800/70 -z-10"></div>
            
            {steps.map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 + 0.3 }}
                className="flex flex-col items-center gap-4 group"
              >
                <div className="w-16 h-16 rounded-2xl bg-[#0f2e1c] border border-green-700/50 flex items-center justify-center text-green-400 relative transition-transform duration-300 group-hover:-translate-y-1">
                  <div className="absolute inset-0 bg-green-400/20 rounded-2xl blur-md opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <step.icon className="w-7 h-7 relative z-10" strokeWidth={1.5} />
                </div>
                <span className="text-white font-medium text-sm tracking-wide">{step.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
