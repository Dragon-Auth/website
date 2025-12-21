'use client';

import { motion } from 'motion/react';
import { Icon } from '@iconify/react';

export default function DeveloperSection() {
  return (
    <section className="py-20 bg-white/5">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
        >
          <div className="flex items-center gap-2 text-dragon-green mb-4">
            <Icon icon="lucide:code" className="w-6 h-6" />
            <span className="font-mono">Developer First</span>
          </div>
          <h2 className="text-4xl font-bold mb-6">Integrate in Minutes</h2>
          <p className="text-gray-400 mb-8 leading-relaxed">
            Our SDKs are typed, tested, and ready for production. 
            Drop in our pre-built components or use our headless API for complete control.
          </p>
          
          <div className="space-y-4">
            {['Type-safe SDKs', 'React Hooks & Components', 'Edge-ready Middleware'].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <Icon icon="lucide:check-circle" className="w-5 h-5 text-dragon-green" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="bg-black rounded-xl p-6 border border-gray-800 font-mono text-sm relative overflow-hidden"
        >
          <div className="flex gap-2 mb-4 border-b border-gray-800 pb-4">
            <div className="w-3 h-3 rounded-full bg-red-500"/>
            <div className="w-3 h-3 rounded-full bg-yellow-500"/>
            <div className="w-3 h-3 rounded-full bg-green-500"/>
          </div>
          <pre className="text-gray-300 overflow-x-auto">
            <code>{`import { DragonAuth } from '@dragon-auth/react';

export default function App() {
  return (
    <DragonAuth 
      projectId="proj_123"
      onSuccess={(user) => {
        console.log('Welcome', user.email);
      }}
    />
  );
}`}</code>
          </pre>
        </motion.div>
      </div>
    </section>
  );
}
