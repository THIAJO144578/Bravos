import { motion, useScroll, useTransform } from 'motion/react';
import { Button } from '../ui/Button';

export function Navbar() {
  const { scrollY } = useScroll();
  const backgroundColor = useTransform(scrollY, [0, 50], ['rgba(11, 11, 11, 0)', 'rgba(11, 11, 11, 0.8)']);
  const borderColor = useTransform(scrollY, [0, 50], ['rgba(255, 255, 255, 0)', 'rgba(255, 255, 255, 0.1)']);

  return (
    <motion.nav 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      style={{ backgroundColor, borderColor }}
      className="fixed top-0 w-full z-50 px-6 py-4 border-b backdrop-blur-xl transition-colors duration-300"
    >
      <div className="container mx-auto flex items-center justify-between">
        <a href="#hero" className="flex items-center">
          <img src="https://connexen.site/wp-content/uploads/2026/05/WhatsApp-Image-2026-04-29-at-23.05.02.png" alt="Grupo Bravos" className="h-10 md:h-12 object-contain" />
        </a>
        
        <div className="hidden md:flex items-center gap-8 font-sans font-medium text-sm text-white/80 uppercase tracking-widest bg-white/5 px-8 py-3 rounded-full border border-white/10 backdrop-blur-md">
          <a href="#solucao" className="hover:text-brand-red transition-colors">O Problema</a>
          <a href="#metodo" className="hover:text-brand-red transition-colors">Método</a>
          <a href="#resultados" className="hover:text-brand-red transition-colors">Resultados</a>
          <a href="#depoimentos" className="hover:text-brand-red transition-colors">Depoimentos</a>
        </div>

        <div className="hidden md:block">
          <Button href="https://wa.me/553184502110?text=Ol%C3%A1%2C%20quero%20lotar%20meu%20delivery!" className="!px-6 !py-3 !text-sm !rounded-xl">Chamar no WhatsApp</Button>
        </div>
      </div>
    </motion.nav>
  );
}
