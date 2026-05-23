import { motion } from 'motion/react';

export function Testimonials() {
  const images = [
    "https://connexen.site/wp-content/uploads/2026/05/Screenshot_1361.png",
    "https://connexen.site/wp-content/uploads/2026/05/Screenshot_1362.png",
    "https://connexen.site/wp-content/uploads/2026/05/Screenshot_1363.png"
  ];

  return (
    <section id="depoimentos" className="py-24 bg-brand-black relative border-t border-white/5">
       <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-5xl md:text-7xl uppercase"
          >
            QUEM CONFIA, <span className="text-brand-red text-glow">VENDE</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-sans font-medium text-white/60 mt-4 text-lg md:text-xl"
          >
            Resultados reais de parceiros que dominaram sua região atuando conosco.
          </motion.p>
        </div>

        <div className="flex flex-col gap-10 items-center">
            {images.map((src, idx) => (
                <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.2 }}
                    className="w-full max-w-4xl rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_40px_rgba(255,255,255,0.03)] bg-white/5 transform hover:scale-[1.01] transition-transform duration-500"
                >
                    <img 
                        src={src} 
                        alt={`Depoimento Grupo Bravos ${idx + 1}`} 
                        className="w-full h-auto object-contain block mx-auto opacity-90 hover:opacity-100 transition-opacity duration-300"
                        loading="lazy"
                    />
                </motion.div>
            ))}
        </div>
       </div>
    </section>
  );
}
