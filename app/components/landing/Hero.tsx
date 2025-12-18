import { ArrowRight } from "lucide-react";
import { Button } from "@/app/components/ui/Button";
import { motion } from 'motion/react';
import DragonOutline from "./DragonOutline";


export function Hero() {
  return (
    <section className="min-h-screen relative overflow-hidden pt-20">
      {/* Animated grid background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(#AEDC93 1px, transparent 1px), linear-gradient(90deg, #AEDC93 1px, transparent 1px)',
          backgroundSize: '50px 50px',
          opacity: 0.1
        }} />
      </div>

      <div className="max-w-8xl mx-auto px-20 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-4"
            >
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-5xl lg:text-6xl leading-tight font-bold"
              >
                Secure Authentication
                <br />
                <span style={{ color: '#AEDC93' }}>Made Simple</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-xl text-gray-400 leading-relaxed"
              >
                DragonAuth provides enterprise-grade authentication solutions with seamless integration. 
                Protect your applications with powerful security features built for developers.
              </motion.p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(174, 220, 147, 0.5)' }}
                whileTap={{ scale: 0.95 }}
                style={{ backgroundColor: '#AEDC93' }}
                className="px-8 py-3 font-bold rounded-lg text-black hover:opacity-90 transition-opacity flex items-center gap-2"
              >
                Get Started
                <ArrowRight size={20} />
              </motion.button>
              <Button variant="outline" className="px-8 py-3">
                View Documentation
              </Button>
            </motion.div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="grid sm:grid-cols-3 gap-6 pt-8"
            >
              {[
                { icon: '⚡', title: 'Lightning Fast', desc: 'Sub-millisecond response times' },
                { icon: '🔒', title: 'Secure by Default', desc: 'Industry-standard encryption' },
                { icon: '🚀', title: 'Easy Integration', desc: 'Works with any stack' }
              ].map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="space-y-2 p-4 rounded-lg border border-gray-800 hover:border-gray-700 transition-all"
                >
                  <div style={{ color: '#AEDC93' }} className="text-3xl">{feature.icon}</div>
                  <h3 className="text-lg">{feature.title}</h3>
                  <p className="text-sm text-gray-400">{feature.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Image */}
          <div className="flex items-center justify-center lg:justify-end">
            <div className="relative">
              <DragonOutline />
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid sm:grid-cols-4 gap-8 mt-24 pt-12 border-t border-gray-800"
        >
          {[
            { value: '10M+', label: 'Active Users' },
            { value: '99.99%', label: 'Uptime SLA' },
            { value: '150+', label: 'Countries' },
            { value: '24/7', label: 'Support' }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.1 }}
              className="text-center"
            >
              <div style={{ color: '#AEDC93' }} className="text-4xl mb-2">{stat.value}</div>
              <div className="text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
