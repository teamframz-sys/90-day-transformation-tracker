'use client';

import { motion } from 'framer-motion';
import {
  Camera,
  Dumbbell,
  BookOpen,
  Activity,
  Apple,
} from 'lucide-react';
import Link from 'next/link';

const quickActions = [
  {
    icon: Dumbbell,
    title: 'Log Workout',
    description: 'Record your exercise session',
    href: '/workout',
    gradient: 'from-orange-600/20 to-red-600/20',
  },
  {
    icon: Camera,
    title: 'Progress Photo',
    description: 'Take or upload a photo',
    href: '/progress',
    gradient: 'from-blue-600/20 to-cyan-600/20',
  },
  {
    icon: Activity,
    title: 'Log Measurements',
    description: 'Record weight & body metrics',
    href: '/progress?tab=measurements',
    gradient: 'from-green-600/20 to-emerald-600/20',
  },
  {
    icon: BookOpen,
    title: 'Journal Entry',
    description: 'Write about your day',
    href: '/journal',
    gradient: 'from-purple-600/20 to-pink-600/20',
  },
  {
    icon: Apple,
    title: 'Log Meals',
    description: 'Track your nutrition',
    href: '/diet',
    gradient: 'from-yellow-600/20 to-orange-600/20',
  },
];

export default function QuickLogPage() {
  return (
    <div className="min-h-screen px-4 py-6 max-w-lg mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold gradient-text mb-2">Quick Log</h1>
        <p className="text-slate-400">What would you like to log today?</p>
      </motion.div>

      <div className="space-y-4">
        {quickActions.map((action, index) => {
          const Icon = action.icon;
          return (
            <motion.div
              key={action.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link href={action.href}>
                <div
                  className={`glass-card p-6 bg-gradient-to-br ${action.gradient} hover:scale-[1.02] transition-transform cursor-pointer`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white mb-1">
                        {action.title}
                      </h3>
                      <p className="text-sm text-slate-400">
                        {action.description}
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
