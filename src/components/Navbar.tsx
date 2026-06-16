import { Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="w-full bg-[#fafaf9] z-50">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center gap-3">
            <div className="text-green-600">
              <Leaf className="w-8 h-8" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-display font-bold text-[1.2rem] tracking-tight text-green-950 uppercase">
                Agro Nova
              </span>
              <span className="font-display font-medium text-[0.85rem] tracking-[0.15em] text-green-600 uppercase">
                Foods
              </span>
            </div>
          </Link>
          <div className="hidden md:flex items-center gap-10 font-medium text-[15px] text-stone-700">
            <Link to="/" className="hover:text-green-700 transition-colors">Inicio</Link>
            <Link to="/nosotros" className="hover:text-green-700 transition-colors">Nosotros</Link>
            <a href="/#productos" className="hover:text-green-700 transition-colors">Productos</a>
            <a href="#" className="hover:text-green-700 transition-colors">Sostenibilidad</a>
            <a href="#" className="hover:text-green-700 transition-colors">Contacto</a>
          </div>
          <button className="hidden md:block px-7 py-3 text-[15px] font-medium text-white bg-green-600 hover:bg-green-700 rounded-full transition-colors shadow-sm">
            Contáctanos
          </button>
        </div>
      </div>
    </nav>
  );
}
