'use client';

import { Check } from 'lucide-react';
import { motion } from 'framer-motion';

interface ChecklistItemProps {
  label: string;
  checked: boolean;
  onToggle: () => void;
  time?: string;
  value?: string | number;
  onValueChange?: (value: string) => void;
}

export default function ChecklistItem({
  label,
  checked,
  onToggle,
  time,
  value,
  onValueChange,
}: ChecklistItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-3 py-3"
    >
      {/* Custom checkbox */}
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={onToggle}
        className={`custom-checkbox ${checked ? 'checked' : ''}`}
        aria-label={`Toggle ${label}`}
      >
        {checked && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          >
            <Check className="w-6 h-6 text-white" strokeWidth={3} />
          </motion.div>
        )}
      </motion.button>

      {/* Label and optional info */}
      <div className="flex-1">
        <p
          className={`font-medium transition-colors ${
            checked ? 'text-slate-300' : 'text-slate-200'
          }`}
        >
          {label}
        </p>
        {time && (
          <p className="text-sm text-slate-400 mt-0.5">{time}</p>
        )}
      </div>

      {/* Optional value input */}
      {value !== undefined && onValueChange && (
        <input
          type="text"
          value={value}
          onChange={(e) => onValueChange(e.target.value)}
          className="w-24 px-3 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
          placeholder="0"
        />
      )}
    </motion.div>
  );
}
