import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface NavigationProps {
  isScrolled: boolean;
}

export const navItems = [
  { name: 'Home', id: 'home' },
  { name: 'Reels', id: 'reels' },
  { name: 'Work', id: 'work' },
  { name: 'YouTube', id: 'youtube' },
  { name: 'Reviews', id: 'reviews' },
  { name: 'Contact', id: 'contact' },
];

function useActiveSection() {
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      const marker = window.scrollY + window.innerHeight / 3;
      let current = 'home';
      for (const { id } of navItems) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= marker) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return active;
}

export default function Navigation({ isScrolled }: NavigationProps) {
  const active = useActiveSection();

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-black/90 backdrop-blur-xl border-b border-white/5'
          : 'bg-transparent'
      }`}
    >
      <div className="w-full px-4 md:px-12 lg:px-20">
        <div className={`flex items-center justify-between gap-4 transition-all duration-500 ${
          isScrolled ? 'h-14 md:h-16' : 'h-16 md:h-20'
        }`}>
          <a href="#home" className="relative z-50 shrink-0">
            <motion.span
              className="text-base md:text-2xl font-bold tracking-[0.2em] md:tracking-[0.25em] text-white"
              whileHover={{ opacity: 0.8 }}
            >
              CAYLO
            </motion.span>
          </a>

          <div className="flex items-center gap-3 sm:gap-6 md:gap-10 overflow-x-auto no-scrollbar">
            {navItems.map((item, index) => {
              const isActive = active === item.id;
              return (
                <motion.div
                  key={item.id}
                  className={`shrink-0 ${item.id === 'home' ? 'hidden sm:block' : ''}`}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <a
                    href={`#${item.id}`}
                    className={`relative block py-1 text-[11px] sm:text-sm tracking-wider transition-colors ${
                      isActive ? 'text-white' : 'text-white/50 hover:text-white'
                    }`}
                  >
                    {item.name}
                    {isActive && (
                      <motion.span
                        layoutId="navIndicator"
                        className="absolute bottom-0 left-0 right-0 h-px bg-white"
                        transition={{ duration: 0.3 }}
                      />
                    )}
                  </a>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
