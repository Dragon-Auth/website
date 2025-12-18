import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Calendar, Clock, User, ArrowRight } from 'lucide-react';

export function BlogSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const blogPosts = [
    {
      title: 'Implementing Zero-Trust Security Architecture',
      excerpt: 'Learn how to build a zero-trust security model for your authentication system with DragonAuth.',
      author: 'Sarah Chen',
      date: 'Dec 10, 2025',
      readTime: '8 min read',
      category: 'Security',
      featured: true
    },
    {
      title: 'Migrating from Legacy Auth to DragonAuth',
      excerpt: 'A comprehensive guide to migrating your existing authentication system to DragonAuth without downtime.',
      author: 'Marcus Rodriguez',
      date: 'Dec 8, 2025',
      readTime: '12 min read',
      category: 'Tutorial'
    },
    {
      title: 'The Future of Passwordless Authentication',
      excerpt: 'Exploring the latest trends in passwordless authentication and how DragonAuth is leading the way.',
      author: 'Emily Watson',
      date: 'Dec 5, 2025',
      readTime: '6 min read',
      category: 'Innovation'
    },
    {
      title: 'Scaling Authentication for 10M+ Users',
      excerpt: 'Lessons learned from scaling authentication infrastructure to handle millions of concurrent users.',
      author: 'David Kim',
      date: 'Dec 3, 2025',
      readTime: '10 min read',
      category: 'Engineering'
    },
    {
      title: 'Biometric Auth: Best Practices',
      excerpt: 'Security considerations and implementation best practices for biometric authentication.',
      author: 'Sarah Chen',
      date: 'Nov 28, 2025',
      readTime: '7 min read',
      category: 'Security'
    },
    {
      title: 'DragonAuth SDK 2.0 Released',
      excerpt: 'Announcing major improvements to our SDK with better performance and new features.',
      author: 'Marcus Rodriguez',
      date: 'Nov 25, 2025',
      readTime: '5 min read',
      category: 'Product'
    }
  ];

  const categories = ['All', 'Security', 'Tutorial', 'Innovation', 'Engineering', 'Product'];

  return (
    <section id="blog" ref={ref} className="min-h-screen py-20 px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-3xl opacity-10" style={{ backgroundColor: '#AEDC93' }} />
      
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
            className="text-5xl mb-4"
          >
            Latest from our <span style={{ color: '#AEDC93' }}>Blog</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto"
          >
            Insights, tutorials, and updates from the DragonAuth team
          </motion.p>
        </motion.div>

        {/* Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap gap-3 justify-center mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2 rounded-full border border-gray-800 hover:border-gray-700 transition-colors text-sm"
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Featured Post */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-12"
        >
          {blogPosts.filter(post => post.featured).map((post) => (
            <motion.div
              key={post.title}
              whileHover={{ scale: 1.02, y: -5 }}
              className="p-8 rounded-xl border border-gray-800 bg-gradient-to-br from-black to-gray-900 backdrop-blur-sm cursor-pointer"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 rounded-full text-xs text-black" style={{ backgroundColor: '#AEDC93' }}>
                  Featured
                </span>
                <span className="px-3 py-1 rounded-full text-xs bg-gray-800">
                  {post.category}
                </span>
              </div>
              <h3 className="text-3xl mb-4">{post.title}</h3>
              <p className="text-gray-400 mb-6 text-lg">{post.excerpt}</p>
              <div className="flex items-center gap-6 text-sm text-gray-400">
                <span className="flex items-center gap-2">
                  <User size={16} />
                  {post.author}
                </span>
                <span className="flex items-center gap-2">
                  <Calendar size={16} />
                  {post.date}
                </span>
                <span className="flex items-center gap-2">
                  <Clock size={16} />
                  {post.readTime}
                </span>
                <motion.span
                  whileHover={{ x: 5 }}
                  className="ml-auto flex items-center gap-2 cursor-pointer"
                  style={{ color: '#AEDC93' }}
                >
                  Read More
                  <ArrowRight size={16} />
                </motion.span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Blog Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.filter(post => !post.featured).map((post, index) => (
            <motion.div
              key={post.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="p-6 rounded-xl border border-gray-800 bg-black/50 backdrop-blur-sm cursor-pointer"
            >
              <span className="px-3 py-1 rounded-full text-xs bg-gray-800 inline-block mb-4">
                {post.category}
              </span>
              <h3 className="text-xl mb-3">{post.title}</h3>
              <p className="text-sm text-gray-400 mb-4">{post.excerpt}</p>
              <div className="flex flex-col gap-2 text-xs text-gray-500">
                <span className="flex items-center gap-2">
                  <User size={14} />
                  {post.author}
                </span>
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-2">
                    <Calendar size={14} />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock size={14} />
                    {post.readTime}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-12 text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 rounded-lg border border-gray-800 hover:border-gray-700 transition-colors inline-flex items-center gap-2"
          >
            View All Posts
            <ArrowRight size={20} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
