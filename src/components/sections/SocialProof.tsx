import { motion } from 'motion/react';
import { TrendingUp, Users, Target } from 'lucide-react';

export function SocialProof() {
  return (
    <section className="py-20 bg-brand-black border-b border-white/5 relative overflow-hidden -mt-12 z-20">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center text-center p-10 bg-brand-dark/80 backdrop-blur-xl rounded-3xl border border-white/5 flex-1 w-full"
          >
            <Users className="w-8 h-8 text-brand-red mb-4" />
            <h3 className="font-display text-5xl md:text-6xl text-white">+5 MIL</h3>
            <p className="font-sans font-bold text-white/50 uppercase tracking-widest mt-2 text-sm">Pedidos Gerados</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center text-center p-10 bg-brand-dark/80 backdrop-blur-xl rounded-3xl border border-white/5 flex-1 w-full"
          >
            <TrendingUp className="w-8 h-8 text-brand-red mb-4" />
            <h3 className="font-display text-5xl md:text-6xl text-white">+79 MIL</h3>
            <p className="font-sans font-bold text-white/50 uppercase tracking-widest mt-2 text-sm">Reais Faturados Mês</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex flex-col items-center text-center p-10 bg-brand-dark/80 backdrop-blur-xl rounded-3xl border border-white/5 flex-1 w-full"
          >
            <Target className="w-8 h-8 text-brand-red mb-4" />
            <h3 className="font-display text-5xl md:text-6xl text-white">98%</h3>
            <p className="font-sans font-bold text-white/50 uppercase tracking-widest mt-2 text-sm">Retenção de Clientes</p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
