import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, RefreshCw, Sparkles, Plus } from 'lucide-react';

const mealTypes = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Snack'];
const dietaryFilters = ['Vegetarian', 'Vegan', 'Gluten-Free', 'Low-Carb'];

const meals = [
  { name: 'Grilled Salmon & Veggies', cal: 380, protein: 32, carbs: 18, fat: 14, match: 90, emoji: '🐟' },
  { name: 'Avocado Toast', cal: 280, protein: 8, carbs: 30, fat: 16, match: 87, emoji: '🥑' },
  { name: 'Berry Smoothie Bowl', cal: 310, protein: 12, carbs: 48, fat: 8, match: 85, emoji: '🫐' },
  { name: 'Chicken Stir Fry', cal: 450, protein: 38, carbs: 32, fat: 12, match: 83, emoji: '🍗' },
  { name: 'Greek Yogurt Parfait', cal: 220, protein: 18, carbs: 28, fat: 6, match: 80, emoji: '🥣' },
  { name: 'Lentil Soup', cal: 350, protein: 22, carbs: 42, fat: 8, match: 78, emoji: '🥘' },
];

function MacroBar({ label, value, max, color }: { label: string; value: number; max: number; color: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-[10px] font-semibold uppercase tracking-wider text-on-surface-variant w-6">{label}</span>
      <div className="flex-1 h-1.5 bg-surface-highest rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${(value / max) * 100}%` }} />
      </div>
      <span className="text-[10px] font-medium text-on-surface-variant w-8 text-right">{value}g</span>
    </div>
  );
}

export default function MealRecommendations() {
  const [activeMeal, setActiveMeal] = useState('All');
  const [activeDiet, setActiveDiet] = useState<string[]>([]);
  const [savedMeals, setSavedMeals] = useState<Set<number>>(new Set());

  const toggleDiet = (diet: string) => {
    setActiveDiet(prev =>
      prev.includes(diet) ? prev.filter(d => d !== diet) : [...prev, diet]
    );
  };

  const toggleSave = (index: number) => {
    setSavedMeals(prev => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="section-title">Meal Recommendations</h1>
        <p className="section-subtitle">Personalized suggestions based on your goals</p>
      </motion.div>

      {/* Filters */}
      <motion.div className="space-y-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
        <div className="flex flex-wrap gap-2">
          {mealTypes.map(type => (
            <button
              key={type}
              onClick={() => setActiveMeal(type)}
              className={activeMeal === type ? 'chip-active' : 'chip-inactive'}
              aria-label={`Filter by ${type}`}
              aria-pressed={activeMeal === type}
            >
              {type}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {dietaryFilters.map(diet => (
            <button
              key={diet}
              onClick={() => toggleDiet(diet)}
              className={activeDiet.includes(diet) ? 'chip-active' : 'chip-inactive'}
              aria-label={`Filter by ${diet}`}
              aria-pressed={activeDiet.includes(diet)}
            >
              {diet}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Hero Recommendation */}
      <motion.div
        className="card bg-gradient-to-br from-surface-lowest to-surface-low p-0 overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="grid md:grid-cols-2">
          <div className="h-48 md:h-auto bg-gradient-to-br from-nourish-100 via-nourish-200 to-nourish-100 flex items-center justify-center">
            <span className="text-7xl">🥙</span>
          </div>
          <div className="p-6 flex flex-col justify-center gap-4">
            <div className="flex items-center gap-2">
              <Sparkles size={16} className="text-[#006e2f]" />
              <span className="text-xs font-bold uppercase tracking-widest text-[#006e2f]">AI Pick for You</span>
            </div>
            <h2 className="text-2xl font-bold text-on-surface">Mediterranean Quinoa Bowl</h2>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-nourish-100 text-[#006e2f] rounded-full text-xs font-semibold">420 cal</span>
              <span className="px-3 py-1 bg-teal-100 text-teal-700 rounded-full text-xs font-semibold">28g protein</span>
              <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-semibold">12g fiber</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="px-3 py-1 bg-nourish-500 text-white rounded-full text-sm font-bold">95% Match</div>
            </div>
            <button className="btn-primary w-fit flex items-center gap-2 mt-2" aria-label="Add Mediterranean Quinoa Bowl to your meals">
              <Plus size={18} />
              Add to My Meals
            </button>
          </div>
        </div>
      </motion.div>

      {/* Meal Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {meals.map((meal, i) => (
          <motion.div
            key={meal.name}
            className="card hover:shadow-nourish-lg transition-shadow duration-300 group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.05 }}
          >
            <div className="w-full h-32 bg-gradient-to-br from-surface-container to-surface-high rounded-2xl flex items-center justify-center mb-4 group-hover:scale-[1.02] transition-transform">
              <span className="text-5xl">{meal.emoji}</span>
            </div>
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-semibold text-on-surface">{meal.name}</h3>
                <p className="text-sm text-on-surface-variant">{meal.cal} kcal</p>
              </div>
              <button
                onClick={() => toggleSave(i)}
                className="p-1.5 rounded-full hover:bg-surface-container transition-colors"
                aria-label={`Save ${meal.name}`}
              >
                <Heart
                  size={18}
                  className={savedMeals.has(i) ? 'fill-rose-500 text-rose-500' : 'text-on-surface-variant'}
                />
              </button>
            </div>
            <div className="space-y-1.5 mb-3">
              <MacroBar label="P" value={meal.protein} max={50} color="bg-teal-500" />
              <MacroBar label="C" value={meal.carbs} max={60} color="bg-nourish-500" />
              <MacroBar label="F" value={meal.fat} max={30} color="bg-amber-400" />
            </div>
            <div className="px-3 py-1 bg-nourish-100 text-[#006e2f] rounded-full text-xs font-bold w-fit">
              {meal.match}% Match
            </div>
          </motion.div>
        ))}
      </div>

      {/* Refresh */}
      <div className="text-center py-6">
        <p className="text-on-surface-variant mb-3">Don't see what you like?</p>
        <button className="btn-secondary flex items-center gap-2 mx-auto" aria-label="Refresh meal suggestions">
          <RefreshCw size={18} />
          Refresh Suggestions
        </button>
      </div>
    </div>
  );
}
