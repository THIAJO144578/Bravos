import { motion } from 'motion/react';
import { Button } from '../ui/Button';

export function Hero() {
  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center overflow-hidden border-b border-white/5">
      {/* Background Image on Right */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=2000&auto=format&fit=crop" 
          alt="Premium Burger on Grill" 
          className="w-full h-full object-cover object-[75%_center] md:object-right"
        />
        {/* Gradient Overlay: Solid black on left, fading to transparent on right, plus a bottom fade */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/95 to-transparent w-full md:w-3/4" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/10 to-transparent" />
        <div className="absolute inset-0 bg-grain opacity-5 mix-blend-overlay" />
      </div>

      <div className="container mx-auto px-6 relative z-10 flex min-h-full pt-32 pb-20">
        {/* LEFT SIDE: Copy */}
        <div className="w-full md:w-[60%] lg:w-[50%] flex flex-col items-start gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center gap-3 px-4 py-2 border border-brand-red/20 bg-brand-red/10 backdrop-blur-md rounded-2xl"
          >
            <div className="w-2 h-2 rounded-full bg-brand-red animate-pulse box-glow" />
            <span className="font-sans font-bold text-xs tracking-widest uppercase text-brand-red">Agência Especializada</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-display text-6xl md:text-[5.5rem] leading-[0.9] uppercase text-white"
          >
            TRÁFEGO PARA <br />
            <span className="text-brand-red text-glow">DELIVERY.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="font-sans font-medium text-lg md:text-xl text-white/70 max-w-md"
          >
            Transformamos visualização em caixa rápido. O sistema de tráfego pago focado e desenhado para quem vive de vender comida.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-4 w-full sm:w-auto flex flex-col gap-4"
          >
            <Button href="https://wa.me/553184502110?text=Ol%C3%A1%2C%20quero%20lotar%20meu%20delivery!" withArrow className="w-full sm:w-auto px-10 py-5 text-xl">
              Quero Mais Clientes
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
