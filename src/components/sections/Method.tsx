import { motion } from 'motion/react';
import { Flame, MousePointerClick, Smartphone } from 'lucide-react';

export function Method() {
  const steps = [
    {
      icon: Flame,
      title: "DESEJO",
      desc: "Fotos que geram água na boca. Não vendemos só comida, vendemos fome.",
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=800&auto=format&fit=crop"
    },
    {
      icon: MousePointerClick,
      title: "TRÁFEGO",
      desc: "Anúncios agressivos no raio do seu delivery. Atingimos seu cliente ideal.",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop"
    },
    {
      icon: Smartphone,
      title: "CLIENTE",
      desc: "Celular não para. Pedidos caindo no WhatsApp toda hora.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop"
    }
  ];

  return (
    <section id="metodo" className="py-24 bg-brand-black relative">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-5xl md:text-7xl uppercase"
          >
            O MÉTODO <span className="text-brand-red text-glow">BRAVOS</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-sans font-medium text-white/60 mt-4 text-lg md:text-xl"
          >
            Um ecossistema premium de vendas desenhado especificamente para a velocidade do delivery.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="relative z-10 flex flex-col group block rounded-3xl overflow-hidden border border-white/5 bg-brand-dark shadow-xl"
            >
              <div className="aspect-[4/3] w-full overflow-hidden relative opacity-80 group-hover:opacity-100 transition-opacity duration-500">
                <img src={step.image} alt={step.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/50 to-transparent" />
              </div>
              <div className="p-8 flex flex-col items-center text-center relative z-20 -mt-12 bg-gradient-to-t from-brand-black to-transparent">
                  <div className="w-16 h-16 rounded-2xl bg-brand-red text-white flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(225,6,0,0.3)]">
                    <step.icon className="w-8 h-8" strokeWidth={2} />
                  </div>
                  <h3 className="font-display text-3xl mb-3 tracking-widest">{step.title}</h3>
                  <p className="font-sans font-medium text-white/70 text-sm">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
