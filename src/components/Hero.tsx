import { motion } from 'motion/react';
import { Leaf, Map, Users } from 'lucide-react';

export default function Hero() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 max-w-[1400px] mx-auto pt-6">
      {/* Main Image Banner */}
      <div className="relative rounded-[2.5rem] overflow-hidden min-h-[500px] md:min-h-[600px] flex items-center shadow-xl shadow-stone-200/50">
        {/* Background Image */}
        <div 
          className="absolute inset-0 z-0 bg-stone-900"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2000&auto=format&fit=crop)',
            backgroundPosition: 'center',
            backgroundSize: 'cover'
          }}
        >
          {/* Gradient Overlay for Text Readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-stone-900/90 via-stone-900/30 to-transparent"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 w-full px-8 md:px-16 lg:px-24 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-medium text-white tracking-tight leading-[1.1] mb-6">
              Alimentamos el hoy,<br />
              <span className="text-green-400 font-bold">cuidamos</span> el mañana.
            </h1>
            
            <p className="text-lg text-stone-200 mb-10 max-w-lg leading-relaxed">
              Productos agrícolas de calidad, cultivados con responsabilidad y pasión por la tierra.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-3.5 bg-green-600 border border-green-600 text-white rounded-full font-medium hover:bg-green-700 transition-colors shadow-lg shadow-green-900/20">
                Nuestros Productos
              </button>
              <button className="px-8 py-3.5 bg-white border border-white text-stone-900 rounded-full font-medium hover:bg-stone-50 transition-colors">
                Conócenos
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating Stats Bar */}
      <div className="relative z-20 max-w-5xl mx-auto -mt-12 md:-mt-16 px-4">
        <div className="bg-white rounded-[2rem] shadow-xl shadow-stone-200/50 p-6 md:p-8 flex flex-col md:flex-row justify-around items-center gap-8 md:gap-4 divide-y md:divide-y-0 md:divide-x divide-stone-100 border border-stone-100">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="flex items-center gap-5 px-6 w-full md:w-auto pt-4 md:pt-0 justify-center md:justify-start"
          >
            <div className="w-14 h-14 bg-green-50 text-green-600 rounded-full flex items-center justify-center shrink-0">
              <Leaf className="w-7 h-7" strokeWidth={1.5} />
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-display font-bold text-stone-900">+500</div>
              <div className="text-sm text-stone-500 font-medium">Productores aliados</div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="flex items-center gap-5 px-6 w-full md:w-auto pt-4 md:pt-0 justify-center md:justify-start"
          >
            <div className="w-14 h-14 bg-green-50 text-green-600 rounded-full flex items-center justify-center shrink-0">
              <Map className="w-7 h-7" strokeWidth={1.5} />
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-display font-bold text-stone-900">+10,000</div>
              <div className="text-sm text-stone-500 font-medium">Hectáreas cultivadas</div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="flex items-center gap-5 px-6 w-full md:w-auto pt-4 md:pt-0 justify-center md:justify-start"
          >
            <div className="w-14 h-14 bg-green-50 text-green-600 rounded-full flex items-center justify-center shrink-0">
              <Users className="w-7 h-7" strokeWidth={1.5} />
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-display font-bold text-stone-900">+25</div>
              <div className="text-sm text-stone-500 font-medium">Países alcanzados</div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
