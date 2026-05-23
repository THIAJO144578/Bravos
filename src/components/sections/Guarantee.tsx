import { motion } from 'motion/react';
import { ShieldCheck } from 'lucide-react';

export function Guarantee() {
  return (
    <section className="py-24 bg-brand-black relative">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12 bg-brand-dark/50 backdrop-blur-xl p-10 md:p-16 rounded-3xl border border-brand-red/20 box-glow overflow-hidden relative">
          
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-brand-red/10 blur-[100px] rounded-full" />
          
          <div className="w-24 h-24 shrink-0 rounded-3xl bg-brand-red/10 flex items-center justify-center border border-brand-red/30 relative">
             <div className="absolute inset-0 rounded-3xl border border-brand-red animate-ping opacity-20" />
             <ShieldCheck className="w-12 h-12 text-brand-red" />
          </div>

          <div className="relative z-10 text-center md:text-left">
             <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-4xl md:text-6xl uppercase mb-4"
            >
              O MAIOR RISCO <span className="text-brand-red">É NOSSO</span>
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-sans font-medium text-lg md:text-xl text-white/70 tracking-wide"
            >
              Nós não vendemos dashboard bonito nem métricas de vaidade. Focamos exclusivamente em <strong className="text-white">RESULTADO</strong>. Se não levarmos clientes reais até o seu WhatsApp prontos para pedir, não faz sentido continuarmos juntos.
            </motion.p>
          </div>

        </div>
      </div>
    </section>
  );
}
