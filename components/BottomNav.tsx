'use client';

import { Home, Dumbbell, PlusCircle, TrendingUp, User } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

export default function BottomNav() {
  const pathname = usePathname();

  const navItems = [
    {
      name: 'Home',
      href: '/',
      icon: Home,
    },
    {
      name: 'Workout',
      href: '/workout',
      icon: Dumbbell,
    },
    {
      name: 'Quick Log',
      href: '/quick-log',
      icon: PlusCircle,
      isCenter: true,
    },
    {
      name: 'Progress',
      href: '/progress',
      icon: TrendingUp,
    },
    {
      name: 'Profile',
      href: '/profile',
      icon: User,
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 safe-area-bottom">
      <div className="relative mx-auto max-w-lg">
        {/* Glass morphism background */}
        <div className="absolute inset-0 backdrop-blur-xl bg-slate-900/80 border-t border-white/10" />

        {/* Navigation items */}
        <div className="relative flex items-center justify-around px-2 py-3">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            if (item.isCenter) {
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className="relative -mt-8"
                >
                  <motion.div
                    whileTap={{ scale: 0.95 }}
                    className="relative w-16 h-16 rounded-full flex items-center justify-center shadow-lg shadow-purple-500/50"
                    style={{
                      background: 'linear-gradient(135deg, #8B5CF6 0%, #3B82F6 100%)',
                    }}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </motion.div>
                </Link>
              );
            }

            return (
              <Link key={item.name} href={item.href} className="relative flex-1">
                <motion.div
                  whileTap={{ scale: 0.95 }}
                  className="flex flex-col items-center justify-center py-2 px-3"
                >
                  <div className="relative">
                    <Icon
                      className={`w-6 h-6 transition-colors ${
                        isActive
                          ? 'text-purple-400'
                          : 'text-slate-400'
                      }`}
                    />
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-purple-400"
                        transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                  </div>
                  <span
                    className={`text-xs mt-1 transition-colors ${
                      isActive
                        ? 'text-purple-400 font-semibold'
                        : 'text-slate-400'
                    }`}
                  >
                    {item.name}
                  </span>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
