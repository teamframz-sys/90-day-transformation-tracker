'use client';

import { motion } from 'framer-motion';
import {
  User,
  Flame,
  TrendingUp,
  Award,
  Settings,
  LogOut,
  Heart,
} from 'lucide-react';

export default function ProfilePage() {
  return (
    <div className="min-h-screen px-4 py-6 max-w-lg mx-auto">
      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6 mb-6 text-center"
      >
        <div className="w-24 h-24 rounded-full bg-gradient-purple mx-auto mb-4 flex items-center justify-center">
          <User className="w-12 h-12 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-white mb-1">Your Name</h1>
        <p className="text-slate-400">Transformation Day 23/90</p>
      </motion.div>

      {/* Stats Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-3 gap-3 mb-6"
      >
        <div className="glass-card p-4 text-center">
          <div className="flex items-center justify-center gap-1 text-orange-400 mb-2">
            <Flame className="w-5 h-5" />
            <span className="text-2xl font-bold">7</span>
          </div>
          <p className="text-xs text-slate-400">Day Streak</p>
        </div>
        <div className="glass-card p-4 text-center">
          <div className="flex items-center justify-center gap-1 text-purple-400 mb-2">
            <TrendingUp className="w-5 h-5" />
            <span className="text-2xl font-bold">18</span>
          </div>
          <p className="text-xs text-slate-400">Workouts</p>
        </div>
        <div className="glass-card p-4 text-center">
          <div className="flex items-center justify-center gap-1 text-green-400 mb-2">
            <Award className="w-5 h-5" />
            <span className="text-2xl font-bold">5</span>
          </div>
          <p className="text-xs text-slate-400">Badges</p>
        </div>
      </motion.div>

      {/* Personal Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card p-6 mb-6"
      >
        <h2 className="text-lg font-semibold text-white mb-4">Personal Info</h2>
        <div className="space-y-3">
          {[
            { label: 'Height', value: '175 cm' },
            { label: 'Starting Weight', value: '77 kg' },
            { label: 'Current Weight', value: '75 kg' },
            { label: 'Goal Weight', value: '72 kg' },
            { label: 'Age', value: '25 years' },
            { label: 'Start Date', value: 'Jan 1, 2025' },
          ].map((item) => (
            <div key={item.label} className="flex justify-between">
              <span className="text-slate-400">{item.label}</span>
              <span className="font-semibold text-white">{item.value}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Achievements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-card p-6 mb-6"
      >
        <h2 className="text-lg font-semibold text-white mb-4">Recent Achievements</h2>
        <div className="space-y-3">
          {[
            { emoji: '🔥', title: '7-Day Streak', desc: 'Keep the fire burning!' },
            { emoji: '💪', title: 'First Push Day', desc: 'Started strong' },
            { emoji: '📸', title: 'First Progress Pic', desc: 'Documented the journey' },
          ].map((achievement, i) => (
            <div key={i} className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-xl">
              <div className="text-3xl">{achievement.emoji}</div>
              <div>
                <p className="font-semibold text-white">{achievement.title}</p>
                <p className="text-sm text-slate-400">{achievement.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="space-y-3"
      >
        <button className="glass-card p-4 w-full flex items-center gap-3 hover:bg-white/5 transition-colors">
          <Settings className="w-5 h-5 text-slate-400" />
          <span className="text-white font-semibold">Settings</span>
        </button>
        <button className="glass-card p-4 w-full flex items-center gap-3 hover:bg-white/5 transition-colors">
          <Heart className="w-5 h-5 text-slate-400" />
          <span className="text-white font-semibold">Support & Feedback</span>
        </button>
        <button className="glass-card p-4 w-full flex items-center gap-3 hover:bg-red-500/10 transition-colors">
          <LogOut className="w-5 h-5 text-red-400" />
          <span className="text-red-400 font-semibold">Log Out</span>
        </button>
      </motion.div>
    </div>
  );
}
