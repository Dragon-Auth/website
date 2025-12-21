import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Icon } from '@iconify/react';
import Image from 'next/image';
import logoImage from '@/assets/dragon-logo.svg'; 
import { Button } from '@/app/components/ui/Button';
import { getGithubStars } from '@/app/components/utils/github';

export default function Header() {
  const navItems = ['Product', 'Developer', 'About', 'Blog', 'Docs'];
  const [githubStars, setGithubStars] = useState<number | null>(null);

  useEffect(() => {
    const fetchGithubStars = async () => {
      const stars = await getGithubStars();
      setGithubStars(stars);
    };

    fetchGithubStars();
  }, []);

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="sticky top-0 w-full z-50 backdrop-blur-lg bg-headerbg"
    >
      <div className="max-w-8xl mx-auto px-10 py-4 flex items-center justify-between">
        <div className="flex items-center gap-32">
          <motion.a 
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 cursor-pointer"
            href='/'
          >
            <Image src={logoImage} alt="dragonAuth" width={32} height={32} className="w-8 h-8" />
            <span className="text-xl font-bold">
              dragon<span className="text-dragon-green">Auth</span>
            </span>
          </motion.a>
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                whileHover={{ scale: 1.05, color: '#AEDC93' }}
                className="text-gray-300 hover:text-white transition-colors"
              >
                {item}
              </motion.a>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4">
           <div className='border border-dragon-green rounded-lg px-3 py-2 flex items-center gap-4'>
            <motion.a
            whileHover={{ scale: 1.05 }}
            href="https://github.com/Dragon-Auth/dragon-auth.git"
            className="text-gray-300 hover:text-white transition-colors flex items-center gap-1"
          >
            <Icon icon="mdi:github" width="24" height="24" />
            <span className="text-sm">Star on GitHub</span>
            <span className="text-sm hidden sm:inline">{githubStars}</span>
          </motion.a>
          </div>
          
          <Button variant="gradient">Sign in</Button>
        </div>
      </div>
    </motion.header>
  );
}
