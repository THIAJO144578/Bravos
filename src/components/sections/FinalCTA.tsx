import { motion } from 'motion/react';
import { Button } from '../ui/Button';

export function FinalCTA() {
  return (
    <section className="relative py-32 overflow-hidden flex items-center justify-center min-h-[70vh] border-t border-white/5">
      <div className="absolute inset-0 bg-brand-black z-0">
         <img 
            src="https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=2000&auto=format&fit=crop" 
            alt="Background CTA"
            className="w-full h-full object-cover opacity-15 blur-sm grayscale"
         />
         <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/90 to-brand-black/30" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center flex flex-col items-center pt-10">
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           className="inline-flex px-6 py-2 border border-brand-red/30 bg-brand-red/10 text-brand-red font-sans font-bold tracking-widest uppercase mb-8 backdrop-blur-md rounded-2xl"
        >
          Aviso Importante
        </motion.div>

        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-display text-6xl md:text-8xl lg:text-9xl uppercase mb-6 leading-[0.9] text-glow"
        >
          POUCAS VAGAS <br />
          <span className="text-white">POR REGIÃO</span>
        </motion.h2>

        <motion.p
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ delay: 0.2 }}
           className="font-sans font-medium text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10"
        >
          Atendemos um número estritamente limitado de deliverys por área. Se o seu concorrente entrar primeiro, você fica de fora.
        </motion.p>

        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ delay: 0.3 }}
        >
          <Button href="https://wa.me/553184502110?text=Ol%C3%A1%2C%20quero%20lotar%20meu%20delivery!" withArrow className="px-10 py-6 text-xl md:text-2xl">
            QUERO LOTAR MEU DELIVERY
          </Button>
        </motion.div>

        <div className="mt-24 border-t border-white/10 pt-10 w-full max-w-4xl flex flex-col md:flex-row justify-between items-center opacity-40 font-sans text-xs tracking-widest gap-6">
           <img src="https://connexen.site/wp-content/uploads/2026/05/WhatsApp-Image-2026-04-29-at-23.05.02.png" alt="Grupo Bravos" className="h-6" />
           <span>GRUPO BRAVOS © 2026 • PERFORMANCE PARA DELIVERY</span>
        </div>
      </div>
    </section>
  );
}
