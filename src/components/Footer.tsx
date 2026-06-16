import { Leaf } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-stone-100 pt-16 pb-8 border-t border-stone-200 text-stone-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-emerald-600 rounded-lg text-white">
              <Leaf className="w-5 h-5" />
            </div>
            <span className="font-display font-semibold text-xl tracking-tight text-emerald-900">
              Agro Nova <span className="text-emerald-600">Foods</span>
            </span>
          </div>
          <div className="flex gap-6 text-sm font-medium">
            <a href="#" className="hover:text-emerald-700 transition">Acerca de nosotros</a>
            <a href="#" className="hover:text-emerald-700 transition">Términos de Servicio</a>
            <a href="#" className="hover:text-emerald-700 transition">Política de Privacidad</a>
            <a href="#" className="hover:text-emerald-700 transition">Contáctanos</a>
          </div>
        </div>
        <div className="text-center md:text-left text-sm text-stone-500 border-t border-stone-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} Agro Nova Foods. Todos los derechos reservados.</p>
          <p>La agricultura del futuro es <span className="text-emerald-700 font-semibold cursor-default hover:text-emerald-600 transition-colors">100% Sostenible</span>.</p>
        </div>
      </div>
    </footer>
  );
}
