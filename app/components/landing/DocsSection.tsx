import { motion, useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { BookOpen, Code, Zap, Shield, Settings, HelpCircle, FileText, Search } from 'lucide-react';

export function DocsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [searchQuery, setSearchQuery] = useState('');

  const docCategories = [
    {
      icon: Zap,
      title: 'Quick Start',
      description: 'Get up and running in under 5 minutes',
      articles: 12,
      popular: true
    },
    {
      icon: Code,
      title: 'API Reference',
      description: 'Complete API documentation and examples',
      articles: 45,
      popular: true
    },
    {
      icon: Shield,
      title: 'Security',
      description: 'Security best practices and guidelines',
      articles: 18,
      popular: false
    },
    {
      icon: Settings,
      title: 'Configuration',
      description: 'Configure DragonAuth for your needs',
      articles: 24,
      popular: false
    },
    {
      icon: HelpCircle,
      title: 'Troubleshooting',
      description: 'Common issues and solutions',
      articles: 32,
      popular: true
    },
    {
      icon: FileText,
      title: 'Guides',
      description: 'Step-by-step implementation guides',
      articles: 28,
      popular: false
    }
  ];

  const popularDocs = [
    { title: 'Getting Started with DragonAuth', category: 'Quick Start', views: '45K' },
    { title: 'Authentication API Reference', category: 'API', views: '38K' },
    { title: 'Implementing OAuth 2.0', category: 'Guides', views: '32K' },
    { title: 'Security Best Practices', category: 'Security', views: '28K' },
    { title: 'Migrating from Auth0', category: 'Guides', views: '24K' }
  ];

  return (
    <section id="docs" ref={ref} className="min-h-screen py-20 px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-10" style={{ backgroundColor: '#AEDC93' }} />
      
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
            className="text-5xl mb-4 font-bold"
          >
            <span className="text-dragon-green">Documentation</span> & Resources
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto"
          >
            Everything you need to integrate and master DragonAuth
          </motion.p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="max-w-2xl mx-auto mb-16"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search documentation..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-gray-900 border border-gray-800 rounded-xl focus:border-gray-700 outline-none text-white placeholder-gray-400 transition-colors"
            />
          </div>
        </motion.div>

        {/* Documentation Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {docCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              whileHover={{ 
                scale: 1.05, 
                y: -10,
                boxShadow: '0 20px 40px rgba(174, 220, 147, 0.2)'
              }}
              className="p-6 rounded-xl border border-gray-800 bg-black/50 backdrop-blur-sm cursor-pointer relative overflow-hidden"
            >
              {category.popular && (
                <span 
                  className="absolute top-4 right-4 px-2 py-1 rounded text-xs text-black"
                  style={{ backgroundColor: '#AEDC93' }}
                >
                  Popular
                </span>
              )}
              <motion.div
                whileHover={{ rotate: 360, scale: 1.2 }}
                transition={{ duration: 0.6 }}
                className="mb-4"
              >
                <category.icon size={40} style={{ color: '#AEDC93' }} />
              </motion.div>
              <h3 className="text-xl mb-2">{category.title}</h3>
              <p className="text-sm text-gray-400 mb-4">{category.description}</p>
              <span className="text-xs text-gray-500">{category.articles} articles</span>
            </motion.div>
          ))}
        </div>

        {/* Popular Documentation */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mb-16"
        >
          <h3 className="text-3xl mb-8">
            Popular <span style={{ color: '#AEDC93' }}>Documentation</span>
          </h3>
          <div className="space-y-4">
            {popularDocs.map((doc, index) => (
              <motion.div
                key={doc.title}
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
                whileHover={{ x: 10, backgroundColor: 'rgba(174, 220, 147, 0.05)' }}
                className="p-4 rounded-lg border border-gray-800 bg-black/30 backdrop-blur-sm cursor-pointer flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <BookOpen size={20} style={{ color: '#AEDC93' }} />
                  <div>
                    <h4 className="text-lg">{doc.title}</h4>
                    <p className="text-sm text-gray-400">{doc.category}</p>
                  </div>
                </div>
                <span className="text-sm text-gray-500">{doc.views} views</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="grid md:grid-cols-3 gap-6"
        >
          {[
            {
              title: 'API Playground',
              description: 'Test our APIs in an interactive environment',
              cta: 'Try it now'
            },
            {
              title: 'Community Forum',
              description: 'Get help from the DragonAuth community',
              cta: 'Join discussion'
            },
            {
              title: 'Video Tutorials',
              description: 'Learn through step-by-step video guides',
              cta: 'Watch now'
            }
          ].map((link, index) => (
            <motion.div
              key={link.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1.4 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="p-6 rounded-xl border border-gray-800 bg-gradient-to-br from-black to-gray-900 cursor-pointer"
            >
              <h4 className="text-xl mb-2">{link.title}</h4>
              <p className="text-sm text-gray-400 mb-4">{link.description}</p>
              <motion.span
                whileHover={{ x: 5 }}
                className="text-sm inline-flex items-center gap-2"
                style={{ color: '#AEDC93' }}
              >
                {link.cta} →
              </motion.span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
