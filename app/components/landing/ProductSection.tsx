'use client';

import { motion } from 'motion/react';
import { Icon } from '@iconify/react';

const features = [
  { icon: 'lucide:zap', title: 'Lightning Fast', desc: 'Sub-millisecond latency' },
  { icon: 'lucide:shield', title: 'Enterprise Security', desc: 'SOC2 Type II Certified' },
  { icon: 'lucide:globe', title: 'Global Edge', desc: 'Deployed to 35+ regions' },
  { icon: 'lucide:users', title: 'Team Management', desc: 'RBAC & SSO built-in' }
];

export default function ProductSection() {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl font-bold mb-4">Why DragonAuth?</h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Built for modern applications that demand speed, security, and scalability.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((f, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-dragon-green/50 transition-colors"
          >
            <div className="w-12 h-12 rounded-lg bg-dragon-green/10 flex items-center justify-center mb-4">
              <Icon icon={f.icon} className="w-6 h-6 text-dragon-green" />
            </div>
            <h3 className="text-xl font-bold mb-2">{f.title}</h3>
            <p className="text-gray-400 text-sm">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
