import { Icon } from '@iconify/react';
import Image from 'next/image';
import logoImage from '@/assets/dragon-logo.svg';

export default function Footer() {
  return (
    <footer className="bg-headerbg py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-4">
               <Image src={logoImage} alt="dragonAuth" width={24} height={24} />
               <span className="text-lg font-bold">dragon<span className="text-[#AEDC93]">Auth</span></span>
            </div>
            <p className="text-gray-400 text-sm">
              Secure. Scalable. Simple
            </p>
          </div>
          
          {/* Example Column */}
          <div>
            <h4 className="font-bold mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-[#AEDC93]">Features</a></li>
              <li><a href="#" className="hover:text-[#AEDC93]">Integrations</a></li>
              <li><a href="#" className="hover:text-[#AEDC93]">Pricing</a></li>
            </ul>
          </div>
          {/* Add other columns... */}
        </div>
        
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">© 2025 DragonAuth. All rights reserved.</p>
          <div className="flex gap-4">
            <Icon icon="mdi:twitter" className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
            <Icon icon="mdi:github" className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
            <Icon icon="mdi:discord" className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
          </div>
        </div>
      </div>
    </footer>
  );
}
