'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Camera,
  TrendingDown,
  Calendar,
  Image as ImageIcon,
} from 'lucide-react';

const tabs = ['Photos', 'Measurements', 'Analytics'];

export default function ProgressPage() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="min-h-screen px-4 py-6 max-w-lg mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-3xl font-bold gradient-text mb-2">Progress Tracking</h1>
        <p className="text-slate-400">Your transformation journey</p>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 p-1 bg-slate-900/50 rounded-2xl">
        {tabs.map((tab, index) => (
          <button
            key={tab}
            onClick={() => setActiveTab(index)}
            className={`flex-1 py-2 px-4 rounded-xl font-semibold transition-all ${
              activeTab === index
                ? 'bg-gradient-purple text-white'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Photos Tab */}
      {activeTab === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          {/* Week Filter */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {Array.from({ length: 13 }).map((_, i) => (
              <button
                key={i}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors"
              >
                Week {i + 1}
              </button>
            ))}
          </div>

          {/* Upload Button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            className="glass-card p-6 w-full flex flex-col items-center justify-center gap-3 hover:bg-white/5 transition-colors"
          >
            <Camera className="w-12 h-12 text-purple-400" />
            <p className="font-semibold text-white">Add Progress Photo</p>
            <p className="text-sm text-slate-400">Take or upload a photo</p>
          </motion.button>

          {/* Photo Grid (Example) */}
          <div className="grid grid-cols-2 gap-3">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="glass-card aspect-[3/4] flex items-center justify-center"
              >
                <ImageIcon className="w-12 h-12 text-slate-600" />
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Measurements Tab */}
      {activeTab === 1 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          {/* Weight Card */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Weight</h3>
              <div className="flex items-center gap-1 text-green-400">
                <TrendingDown className="w-4 h-4" />
                <span className="text-sm font-semibold">-2 kg</span>
              </div>
            </div>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-4xl font-bold text-white">75</span>
              <span className="text-slate-400">kg</span>
            </div>
            <p className="text-sm text-slate-400">Starting: 77 kg</p>
          </div>

          {/* Body Measurements */}
          <div className="glass-card p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Body Measurements</h3>
            <div className="space-y-3">
              {[
                { label: 'Chest', value: '98 cm' },
                { label: 'Waist', value: '82 cm' },
                { label: 'Biceps', value: '36 cm' },
                { label: 'Thighs', value: '58 cm' },
              ].map((measurement) => (
                <div key={measurement.label} className="flex justify-between">
                  <span className="text-slate-400">{measurement.label}</span>
                  <span className="font-semibold text-white">{measurement.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Add Measurements Button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            className="gradient-button w-full py-4"
          >
            Add New Measurements
          </motion.button>
        </motion.div>
      )}

      {/* Analytics Tab */}
      {activeTab === 2 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          {/* Completion Rate */}
          <div className="glass-card p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Overall Completion</h3>
            <div className="flex items-center justify-center mb-4">
              <div className="relative w-32 h-32">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="rgba(148, 163, 184, 0.2)"
                    strokeWidth="12"
                    fill="none"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="url(#gradient)"
                    strokeWidth="12"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray="351.86"
                    strokeDashoffset="88"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#8B5CF6" />
                      <stop offset="100%" stopColor="#3B82F6" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-3xl font-bold gradient-text">75%</span>
                </div>
              </div>
            </div>
            <p className="text-center text-slate-400">
              You're crushing it! Keep going!
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Workouts', value: '18' },
              { label: 'Rest Days', value: '3' },
              { label: 'Perfect Days', value: '12' },
              { label: 'Current Streak', value: '7' },
            ].map((stat) => (
              <div key={stat.label} className="glass-card p-4">
                <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-sm text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
