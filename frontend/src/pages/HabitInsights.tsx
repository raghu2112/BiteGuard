import { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingDown, TrendingUp, Award, Target, Droplets, Trophy, Zap } from 'lucide-react';

const timeRanges = ['Week', 'Month', '3 Months'];

const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const calorieData = [1820, 1650, 1780, 1550, 1700, 1900, 1680];
const maxCal = Math.max(...calorieData);

const metrics = [
  { label: 'Avg Daily Calories', value: '1,680', change: -5, icon: TrendingDown, color: 'text-nourish-500' },
  { label: 'Protein Goal Hit', value: '78%', change: 12, icon: TrendingUp, color: 'text-teal-500' },
  { label: 'Best Streak', value: '12 Days', change: 0, icon: Award, color: 'text-amber-500' },
  { label: 'Meal Consistency', value: '85%', change: 3, icon: Target, color: 'text-[#006e2f]' },
];

const macros = [
  { name: 'Protein', pct: 30, color: 'bg-teal-500' },
  { name: 'Carbs', pct: 45, color: 'bg-nourish-500' },
  { name: 'Fat', pct: 25, color: 'bg-amber-400' },
];

const insights = [
  { icon: Trophy, title: 'Protein Champion', desc: "You've hit your protein goals 5 days in a row.", bg: 'bg-teal-50', iconColor: 'text-teal-600' },
  { icon: Droplets, title: 'Hydration Alert', desc: 'Water intake dropped 20% this week. Stay hydrated!', bg: 'bg-amber-50', iconColor: 'text-amber-600' },
  { icon: Zap, title: 'Consistency Win', desc: "You've logged meals for 12 consecutive days.", bg: 'bg-nourish-50', iconColor: 'text-[#006e2f]' },
];

const weeklyComparison = [
  { label: 'Calories', thisWeek: 78, lastWeek: 82 },
  { label: 'Protein', thisWeek: 85, lastWeek: 73 },
  { label: 'Hydration', thisWeek: 70, lastWeek: 65 },
  { label: 'Consistency', thisWeek: 90, lastWeek: 85 },
];

export default function HabitInsights() {
  const [activeRange, setActiveRange] = useState('Week');

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="section-title">Habit Insights</h1>
        <p className="section-subtitle">Track your nutritional patterns and progress</p>
      </motion.div>

      {/* Time Range Selector */}
      <motion.div
        className="flex bg-surface-container rounded-full p-1 w-fit"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        {timeRanges.map(range => (
          <button
            key={range}
            onClick={() => setActiveRange(range)}
            className={activeRange === range ? 'nav-link-active' : 'nav-link'}
            aria-label={`View ${range} data`}
            aria-pressed={activeRange === range}
          >
            {range}
          </button>
        ))}
      </motion.div>

      {/* Chart Area */}
      <motion.div
        className="card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h3 className="font-semibold text-on-surface mb-6">Calorie Intake Trend</h3>
        <div className="flex items-end gap-3 h-48">
          {calorieData.map((cal, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              <span className="text-[10px] font-semibold text-on-surface-variant">{cal}</span>
              <div className="w-full bg-surface-container rounded-t-lg overflow-hidden" style={{ height: '160px' }}>
                <div
                  className="w-full bg-gradient-to-t from-[#006e2f] to-[#22c55e] rounded-t-lg transition-all duration-700 ease-out"
                  style={{
                    height: `${(cal / maxCal) * 100}%`,
                    marginTop: `${100 - (cal / maxCal) * 100}%`,
                  }}
                />
              </div>
              <span className="text-xs font-medium text-on-surface-variant">{weekDays[i]}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Metric Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m, i) => (
          <motion.div
            key={m.label}
            className="card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.05 }}
          >
            <div className="flex items-center justify-between mb-3">
              <m.icon size={20} className={m.color} />
              {m.change !== 0 && (
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                  m.change > 0 ? 'bg-nourish-100 text-[#006e2f]' : 'bg-amber-100 text-amber-700'
                }`}>
                  {m.change > 0 ? '+' : ''}{m.change}%
                </span>
              )}
            </div>
            <p className="text-2xl font-bold text-on-surface">{m.value}</p>
            <p className="text-xs text-on-surface-variant mt-1 uppercase tracking-wider">{m.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Nutrition Breakdown */}
      <motion.div
        className="card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <h3 className="font-semibold text-on-surface mb-5">Nutrition Breakdown</h3>
        <div className="flex rounded-full overflow-hidden h-4 mb-6">
          {macros.map(macro => (
            <div
              key={macro.name}
              className={`${macro.color} transition-all duration-500`}
              style={{ width: `${macro.pct}%` }}
            />
          ))}
        </div>
        <div className="flex justify-center gap-8">
          {macros.map(macro => (
            <div key={macro.name} className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full ${macro.color}`} />
              <span className="text-sm text-on-surface-variant">
                {macro.name} <span className="font-semibold text-on-surface">{macro.pct}%</span>
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* AI Insights */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <h2 className="section-title mb-4">AI Insights</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {insights.map((insight) => (
            <div key={insight.title} className={`${insight.bg} rounded-3xl p-5 flex flex-col gap-3`}>
              <div className="w-10 h-10 rounded-2xl bg-white/80 flex items-center justify-center">
                <insight.icon size={20} className={insight.iconColor} />
              </div>
              <h3 className="font-semibold text-on-surface">{insight.title}</h3>
              <p className="text-sm text-on-surface-variant">{insight.desc}</p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Weekly Comparison */}
      <motion.div
        className="card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <h3 className="font-semibold text-on-surface mb-5">Weekly Comparison</h3>
        <div className="space-y-4">
          {weeklyComparison.map(item => (
            <div key={item.label} className="space-y-1.5">
              <div className="flex justify-between text-sm">
                <span className="font-medium text-on-surface">{item.label}</span>
                <span className="text-on-surface-variant">This week vs last</span>
              </div>
              <div className="flex gap-2 items-center">
                <div className="flex-1 h-2.5 bg-surface-highest rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#006e2f] to-[#22c55e] rounded-full transition-all duration-700"
                    style={{ width: `${item.thisWeek}%` }}
                  />
                </div>
                <span className="text-xs font-bold text-[#006e2f] w-10">{item.thisWeek}%</span>
              </div>
              <div className="flex gap-2 items-center">
                <div className="flex-1 h-2.5 bg-surface-highest rounded-full overflow-hidden">
                  <div
                    className="h-full bg-surface-high rounded-full transition-all duration-700"
                    style={{ width: `${item.lastWeek}%` }}
                  />
                </div>
                <span className="text-xs font-medium text-on-surface-variant w-10">{item.lastWeek}%</span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
