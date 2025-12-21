'use client';

import { useScroll, useTransform, motion } from 'motion/react';
import Header from '@/app/components/layout/Header';
import Footer from '@/app/components/layout/Footer';
import {Hero} from '@/app/components/landing/Hero';
import ProductSection from '@/app/components/landing/ProductSection';
import DeveloperSection from '@/app/components/landing/DeveloperSection';
import {AboutSection} from '@/app/components/landing/AboutSection';
import {BlogSection} from '@/app/components/landing/BlogSection';
import {DocsSection} from '@/app/components/landing/DocsSection';
import FloatingDragon from '@/app/components/landing/FloatingDragon';

export default function Home() {
  const { scrollYProgress } = useScroll();
  
  // Smooth background transition based on scroll position
  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 0.2, 0.4, 0.6, 0.8],
    ['#000000', '#0a0a0a', '#000000', '#0a0a0a', '#000000']
  );

  return (
    <motion.div style={{ backgroundColor }} className="min-h-screen text-white">
      {/* Global Elements */}
      <Header />
      <FloatingDragon />

      {/* Main Content */}
      <main>
        <div id="home">
            <Hero />
        </div>
        <div id="product">
            <ProductSection />
        </div>
        <div id="developer">
            <DeveloperSection />
        </div>
        <div id="about">
            <AboutSection />
        </div>
        <div id="blog">
            <BlogSection />
        </div>
        <div id="docs">
            <DocsSection />
        </div>
        <div id="docs">
            <DocsSection />
        </div>
      </main>

      <Footer />
    </motion.div>
  );
}
