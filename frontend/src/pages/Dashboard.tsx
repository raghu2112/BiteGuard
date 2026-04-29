import { motion } from 'framer-motion';
import { Activity, Droplets, Flame, TrendingUp, Sparkles, ChevronRight, Plus } from 'lucide-react';

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

function HealthScoreRing({ score }: { score: number }) {
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative w-36 h-36">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="54" fill="none" stroke="#e2ebde" strokeWidth="8" />
        <circle
          cx="60"
          cy="60"
          r="54"
          fill="none"
          stroke="url(#gradient)"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-1000 ease-out"
        />
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#006e2f" />
            <stop offset="100%" stopColor="#22c55e" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold text-on-surface">{score}</span>
        <span className="text-xs font-medium text-on-surface-variant uppercase tracking-wider">Score</span>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, sub, color, progress }: {
  icon: any; label: string; value: string; sub: string; color: string; progress?: number;
}) {
  return (
    <motion.div className="card flex flex-col gap-3" {...fadeUp}>
      <div className="flex items-center justify-between">
        <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${color}`}>
          <Icon size={20} className="text-white" />
        </div>
        <span className="text-xs font-medium text-on-surface-variant uppercase tracking-wider">{label}</span>
      </div>
      <div>
        <p className="text-2xl font-bold text-on-surface">{value}</p>
        <p className="text-sm text-on-surface-variant mt-0.5">{sub}</p>
      </div>
      {progress !== undefined && (
        <div className="w-full bg-surface-highest h-2 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#006e2f] to-[#22c55e] transition-all duration-700"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
    </motion.div>
  );
}

function MealCard({ name, calories, time, status }: {
  name: string; calories: string; time: string; status: 'done' | 'pending';
}) {
  return (
    <div className={`card min-w-[220px] flex flex-col gap-3 ${status === 'pending' ? 'border-2 border-dashed border-outline-variant' : ''}`}>
      <div className="w-full h-28 rounded-2xl bg-surface-container flex items-center justify-center overflow-hidden">
        {status === 'done' ? (
          <div className="w-full h-full bg-gradient-to-br from-nourish-100 to-nourish-200 flex items-center justify-center">
            <span className="text-3xl">🥗</span>
          </div>
        ) : (
          <Plus size={24} className="text-on-surface-variant" />
        )}
      </div>
      <div>
        <span className="text-xs font-medium text-on-surface-variant uppercase tracking-wider">{time}</span>
        <p className="font-semibold text-on-surface mt-0.5">{name}</p>
        <p className="text-sm text-on-surface-variant">{calories}</p>
      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
      {/* Welcome */}
      <motion.div {...fadeUp}>
        <h1 className="text-3xl font-bold text-on-surface">
          Good Morning, <span className="text-[#006e2f]">Alex</span>
        </h1>
        <p className="text-on-surface-variant mt-1">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </p>
      </motion.div>

      {/* Health Score + Stats Row */}
      <div className="grid lg:grid-cols-4 gap-6">
        <motion.div className="card flex flex-col items-center justify-center gap-3 lg:col-span-1" {...fadeUp}>
          <HealthScoreRing score={82} />
          <p className="text-sm font-medium text-on-surface-variant">Your Health Score</p>
        </motion.div>

        <div className="lg:col-span-3 grid sm:grid-cols-3 gap-6">
          <StatCard
            icon={Activity}
            label="Calories"
            value="1,450"
            sub="of 2,000 kcal"
            color="bg-gradient-to-br from-[#006e2f] to-[#22c55e]"
            progress={72}
          />
          <StatCard
            icon={Droplets}
            label="Hydration"
            value="6 / 8"
            sub="glasses today"
            color="bg-gradient-to-br from-teal-500 to-teal-400"
            progress={75}
          />
          <StatCard
            icon={Flame}
            label="Streak"
            value="12 Days"
            sub="personal best!"
            color="bg-gradient-to-br from-amber-500 to-amber-400"
          />
        </div>
      </div>

      {/* Quick Actions */}
      <motion.div className="flex flex-wrap gap-4" {...fadeUp} transition={{ delay: 0.2 }}>
        <button className="btn-primary flex items-center gap-2" aria-label="Get meal recommendation">
          <Sparkles size={18} />
          Get Recommendation
        </button>
        <button className="btn-outline flex items-center gap-2" aria-label="Log a meal">
          <Plus size={18} />
          Log a Meal
        </button>
      </motion.div>

      {/* Today's Meals */}
      <motion.section {...fadeUp} transition={{ delay: 0.3 }}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="section-title">Today's Meals</h2>
          <button className="text-sm font-medium text-[#006e2f] flex items-center gap-1 hover:gap-2 transition-all" aria-label="View all meals">
            View All <ChevronRight size={16} />
          </button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2">
          <MealCard name="Oatmeal Bowl" calories="320 kcal" time="Breakfast" status="done" />
          <MealCard name="Grilled Chicken Salad" calories="480 kcal" time="Lunch" status="done" />
          <MealCard name="Add Dinner" calories="—" time="Dinner" status="pending" />
        </div>
      </motion.section>

      {/* Recent Insights */}
      <motion.section {...fadeUp} transition={{ delay: 0.4 }}>
        <h2 className="section-title mb-4">Recent Insights</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="card-tonal flex items-start gap-4">
            <div className="w-10 h-10 rounded-2xl bg-nourish-100 flex items-center justify-center shrink-0">
              <TrendingUp size={20} className="text-[#006e2f]" />
            </div>
            <div>
              <p className="font-semibold text-on-surface">Protein Up 15%</p>
              <p className="text-sm text-on-surface-variant mt-0.5">Your protein intake improved this week.</p>
            </div>
          </div>
          <div className="card-tonal flex items-start gap-4">
            <div className="w-10 h-10 rounded-2xl bg-nourish-100 flex items-center justify-center shrink-0">
              <Sparkles size={20} className="text-[#006e2f]" />
            </div>
            <div>
              <p className="font-semibold text-on-surface">Add Leafy Greens</p>
              <p className="text-sm text-on-surface-variant mt-0.5">Try adding more greens to hit your fiber goal.</p>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
