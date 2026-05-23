import { motion } from 'motion/react';

export function Problem() {
  return (
    <section id="solucao" className="py-24 bg-brand-black relative border-b border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <div className="w-full lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-white/10 opacity-90 grayscale hover:grayscale-0 transition-all duration-700 shadow-[0_0_40px_rgba(225,6,0,0.15)] bg-brand-dark"
            >
              <img 
                src="https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1200&auto=format&fit=crop" 
                alt="Premium Pizza Delivery"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-80" />
              
              <div className="absolute bottom-6 md:bottom-8 left-6 md:left-8">
                <p className="font-display text-2xl md:text-3xl text-white transform -rotate-2 bg-brand-red px-6 py-3 inline-block rounded-2xl shadow-lg">
                  A PIZZA É BOA, MAS...
                </p>
              </div>
            </motion.div>
          </div>

          <div className="w-full lg:w-1/2 flex flex-col gap-8">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-5xl md:text-7xl leading-[0.9] uppercase"
            >
              Curtida não <br /> <span className="text-brand-red text-glow">paga boleto.</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-6 font-sans font-medium text-lg lg:text-xl text-white/70"
            >
              <p>
                A maioria dos deliverys não quebra por falta de qualidade na comida. Eles quebram por falta de <strong className="text-white">POSICIONAMENTO E TRÁFEGO</strong>.
              </p>
              <p>
                Seu delivery precisa de clientes reais. Pessoas famintas, na sua região, com o cartão na mão prontas para pedir agora.
              </p>
              <div className="border-l-4 border-brand-red pl-6 py-4 mt-8 bg-brand-red/5 rounded-r-2xl border-y border-r border-brand-red/10">
                <p className="font-display text-2xl md:text-3xl text-white uppercase tracking-wider">
                  "Mais pessoas vendo = mais pedidos no WhatsApp."
                </p>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
