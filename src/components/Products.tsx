import { motion } from 'motion/react';
import { ShieldCheck, Leaf } from 'lucide-react';

const products = [
  {
    name: "Harina de Yuca",
    english: "Cassava Flour",
    weight: "500g",
    features: ["100% Natural", "Sin Gluten", "Vegano"],
    description: "Versátil, funcional y de excelente desempeño. Ideal para panes, tortas, arepas y buñuelos.",
    image: "https://images.unsplash.com/photo-1506458961255-571f40df5aad?q=80&w=800&auto=format&fit=crop", // Abstract representation of flour/grains
    color: "from-amber-100 to-amber-50"
  },
  {
    name: "Harina de Plátano",
    english: "Plantain Flour",
    weight: "500g",
    features: ["100% Natural", "Sin Gluten", "Vegano"],
    description: "Aporta textura, sabor y alto valor nutricional. Perfecta para coladas, pancakes y sopas.",
    image: "https://images.unsplash.com/photo-1628779261021-f11a43a088cd?q=80&w=800&auto=format&fit=crop", // Abstract representation of bananas/plantains
    color: "from-green-100 to-green-50"
  },
  {
    name: "Soluciones Industriales",
    english: "Industrial Supply",
    weight: "25 Kg",
    features: ["Mayoristas", "Industrias", "Panaderías"],
    description: "Abastecimiento confiable de harina de yuca y plátano con calidad uniforme y acompañamiento comercial directly.",
    image: "https://images.unsplash.com/photo-1588611846559-009c952fa8e7?q=80&w=800&auto=format&fit=crop",
    color: "from-stone-200 to-stone-100"
  }
];

export default function Products() {
  return (
    <section id="productos" className="py-24 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 bg-white my-10 rounded-[3rem] shadow-sm border border-stone-100/50 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-green-50/50 rounded-full blur-3xl -z-10 translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
        <div>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-stone-900 mb-6">
            Nuestros <span className="text-green-600">Productos</span>
          </h2>
          <p className="text-stone-600 max-w-2xl text-lg leading-relaxed">
            Nutriendo el futuro, sosteniblemente. Elaboramos harinas premium certificadas, ideales para uso en el hogar y en la industria alimenticia. 
          </p>
        </div>
        <button className="px-8 py-3.5 bg-green-600 text-white rounded-full font-medium hover:bg-green-700 transition-colors shrink-0 shadow-lg shadow-green-600/20">
          Descargar Catálogo
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {products.map((product, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 }}
            className="group flex flex-col bg-white rounded-[2.5rem] overflow-hidden border border-stone-200 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
          >
            {/* Image Section */}
            <div className={`relative h-64 overflow-hidden bg-gradient-to-br ${product.color} p-4`}>
              <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full z-10 flex items-center gap-2 font-bold text-stone-900 shadow-sm">
                {product.weight}
              </div>
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-700 shadow-inner mix-blend-multiply"
              />
            </div>

            {/* Content Section */}
            <div className="p-8 flex-1 flex flex-col">
              <div className="mb-6">
                <h3 className="font-display font-bold text-stone-900 text-2xl uppercase tracking-tight mb-1">{product.name}</h3>
                <p className="text-stone-400 font-medium tracking-widest text-xs uppercase">{product.english}</p>
              </div>
              
              <p className="text-stone-600 mb-8 leading-relaxed flex-1">{product.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-8">
                {product.features.map((feature, i) => (
                  <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-stone-100 text-stone-700 text-xs font-semibold rounded-lg border border-stone-200/60">
                    {i === 0 ? <ShieldCheck className="w-3.5 h-3.5 text-green-600" /> : <Leaf className="w-3.5 h-3.5 text-green-600" />}
                    {feature}
                  </span>
                ))}
              </div>

              <button className="w-full py-4 bg-[#112d1b] text-white font-medium rounded-2xl group-hover:bg-green-600 transition-colors flex justify-center items-center gap-2">
                Solicitar cotización
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
