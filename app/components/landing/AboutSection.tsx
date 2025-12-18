import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Target, Users, Award, TrendingUp } from 'lucide-react';

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const values = [
    {
      icon: Target,
      title: 'Mission-Driven',
      description: 'We believe security should be accessible to everyone, from startups to enterprises.'
    },
    {
      icon: Users,
      title: 'Developer-First',
      description: 'Built by developers, for developers. We understand your pain points and needs.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Committed to maintaining the highest standards in security and reliability.'
    },
    {
      icon: TrendingUp,
      title: 'Innovation',
      description: 'Constantly evolving to stay ahead of emerging security threats and technologies.'
    }
  ];

  return (
    <section id="about" ref={ref} className="py-20 px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute right-1/4 w-96 h-96 rounded-full blur-3xl opacity-10" style={{ backgroundColor: '#AEDC93' }} />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl mb-4 font-semibold"
          >
            About dragon<span style={{ color: '#AEDC93' }}>Auth</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl text-gray-400 max-w-3xl mx-auto"
          >
            We are on a mission to make authentication secure, simple, and accessible for every developer and organization worldwide.
          </motion.p>
        </motion.div>

        {/* Values */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="p-6 rounded-xl border border-gray-800 bg-black/50 backdrop-blur-sm text-center"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="inline-block mb-4"
              >
                <value.icon size={40} style={{ color: '#AEDC93' }} />
              </motion.div>
              <h3 className="text-xl mb-2">{value.title}</h3>
              <p className="text-sm text-gray-400">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
