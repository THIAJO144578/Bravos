import { motion } from 'motion/react';

export function Results() {
  return (
    <section id="resultados" className="py-24 bg-brand-black relative">
      <div className="container mx-auto px-6 border-t border-white/5 pt-24">
        <div className="max-w-3xl mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-5xl md:text-7xl uppercase leading-[0.9]"
            >
              O CAOS <span className="text-brand-red text-glow">LUCRATIVO</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-sans font-medium text-lg text-white/60 mt-6"
            >
              Cozinhas a mil, motoboys não param, faturamento no talo. A meta é fazer a expedição suar.
            </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:auto-rows-min">
          {/* Main big image */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-8 md:row-span-2 rounded-3xl overflow-hidden relative group border border-white/10"
          >
            <img 
              src="https://images.unsplash.com/photo-1578474846511-04ba529f0b88?q=80&w=1200&auto=format&fit=crop" 
              alt="Busy Grill Flames" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 min-h-[350px] md:min-h-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-black to-transparent/20 opacity-80" />
             <div className="absolute bottom-8 left-8 pr-8">
                <span className="bg-brand-red px-4 py-2 font-display text-xl tracking-widest rounded-xl mb-4 inline-block">OPERAÇÃO NO LIMITE</span>
                <p className="font-sans text-white/80 max-w-sm hidden md:block">Nossos parceiros relatam que o maior problema depois de 30 dias é não ter motoboy suficiente para entregar tudo.</p>
            </div>
          </motion.div>

          {/* Metric block 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="md:col-span-4 rounded-3xl bg-brand-dark/80 backdrop-blur-md p-8 pt-12 border border-white/10 flex flex-col justify-end relative overflow-hidden group min-h-[220px]"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-red/10 blur-[50px] rounded-full group-hover:bg-brand-red/30 transition-colors" />
            <p className="text-white/50 text-xs font-bold uppercase tracking-widest mb-1 font-sans">Custo por Pedido Ideal</p>
            <p className="font-display text-6xl text-white mb-3 tracking-wide">R$ 1,42</p>
            <p className="text-brand-red text-xs font-bold bg-brand-red/10 border border-brand-red/30 rounded-xl px-3 py-1 inline-flex w-max">-45% vs concorrência</p>
          </motion.div>

          {/* Metric block 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:col-span-4 rounded-3xl bg-brand-dark/80 backdrop-blur-md p-8 border border-white/10 flex flex-col justify-end relative overflow-hidden group min-h-[220px]"
          >
            <div className="absolute top-0 left-0 w-32 h-32 bg-emerald-500/10 blur-[50px] rounded-full group-hover:bg-emerald-500/20 transition-colors" />
            <p className="text-white/50 text-xs font-bold uppercase tracking-widest mb-1 font-sans">Retorno Médio Global</p>
            <p className="font-display text-6xl text-white mb-3 tracking-wide">12.5x</p>
            <p className="text-emerald-400 text-xs font-bold bg-emerald-400/10 border border-emerald-400/30 rounded-xl px-3 py-1 inline-flex w-max">ROAS Positivo</p>
          </motion.div>

          {/* Kitchen Image wide */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="md:col-span-12 rounded-3xl overflow-hidden relative group border border-brand-red/20 shadow-[0_0_40px_rgba(225,6,0,0.08)] bg-brand-dark mt-2"
          >
             <div className="flex flex-col md:flex-row h-full items-stretch">
                <div className="w-full md:w-[45%] p-10 md:p-14 flex flex-col justify-center gap-4 relative overflow-hidden z-10 bg-brand-black/90">
                    <div className="absolute bottom-0 left-0 w-full h-full bg-brand-red/10 blur-[80px]" />
                    <h3 className="font-display text-4xl lg:text-5xl text-white leading-none">PRECISA DE MAIS <span className="text-brand-red">ESTOQUE?</span></h3>
                    <p className="font-sans font-medium text-white/70 mt-2">
                        Preparamos campanhas agressivas que esgotam produtos específicos em menos de 4 horas usando picos de demanda programados com tráfego pesado.
                    </p>
                </div>
                <div className="w-full md:w-[55%] h-64 md:h-auto overflow-hidden relative border-l border-white/5">
                    <img 
                      src="https://images.unsplash.com/photo-1556155092-490a1ba16284?q=80&w=1200&auto=format&fit=crop" 
                      alt="Kitchen Preparation" 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-brand-black to-transparent hidden md:block" />
                </div>
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
