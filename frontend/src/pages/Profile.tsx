import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Target, Utensils, Bell, Settings, HelpCircle, Minus, Plus, X, Save, RotateCcw } from 'lucide-react';

const sidebarItems = [
  { icon: User, label: 'Personal Info' },
  { icon: Target, label: 'Health Goals' },
  { icon: Utensils, label: 'Dietary Preferences' },
  { icon: Bell, label: 'Notifications' },
  { icon: Settings, label: 'Account Settings' },
  { icon: HelpCircle, label: 'Help & Support' },
];

const activityLevels = ['Sedentary', 'Light', 'Moderate', 'Active', 'Very Active'];
const dietaryOptions = ['Vegetarian', 'Vegan', 'Gluten-Free', 'Dairy-Free', 'Nut-Free', 'Low-Carb'];

export default function Profile() {
  const [activeSection, setActiveSection] = useState('Health Goals');
  const [calorieTarget, setCalorieTarget] = useState(2000);
  const [weightGoal, setWeightGoal] = useState('Maintain');
  const [proteinTarget, setProteinTarget] = useState(120);
  const [waterGoal, setWaterGoal] = useState('8 glasses');
  const [activityLevel, setActivityLevel] = useState('Moderate');
  const [dietaryPrefs, setDietaryPrefs] = useState(['Vegetarian']);
  const [allergens, setAllergens] = useState(['Peanuts', 'Shellfish']);

  const toggleDiet = (diet: string) => {
    setDietaryPrefs(prev =>
      prev.includes(diet) ? prev.filter(d => d !== diet) : [...prev, diet]
    );
  };

  const removeAllergen = (allergen: string) => {
    setAllergens(prev => prev.filter(a => a !== allergen));
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="section-title">Profile & Settings</h1>
        <p className="section-subtitle">Manage your health goals and preferences</p>
      </motion.div>

      <div className="grid lg:grid-cols-10 gap-6">
        {/* Sidebar */}
        <motion.aside
          className="lg:col-span-3 space-y-4"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          {/* Profile Card */}
          <div className="card text-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-nourish-400 to-nourish-600 flex items-center justify-center text-white text-2xl font-bold mx-auto mb-3">
              AK
            </div>
            <h2 className="text-lg font-bold text-on-surface">Alex Kumar</h2>
            <p className="text-sm text-on-surface-variant">alex@email.com</p>
            <p className="text-xs text-on-surface-variant mt-1">Member since Jan 2026</p>
            <button className="btn-outline w-full mt-4 text-sm py-2" aria-label="Edit profile">
              Edit Profile
            </button>
          </div>

          {/* Nav Menu */}
          <div className="card p-2">
            {sidebarItems.map(item => (
              <button
                key={item.label}
                onClick={() => setActiveSection(item.label)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-left text-sm font-medium transition-all ${
                  activeSection === item.label
                    ? 'bg-nourish-100 text-[#006e2f]'
                    : 'text-on-surface-variant hover:bg-surface-container'
                }`}
                aria-label={`Go to ${item.label}`}
                aria-current={activeSection === item.label ? 'page' : undefined}
              >
                <item.icon size={18} />
                {item.label}
              </button>
            ))}
          </div>
        </motion.aside>

        {/* Content */}
        <motion.main
          className="lg:col-span-7"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="card space-y-8">
            <h2 className="text-xl font-bold text-on-surface">{activeSection}</h2>

            {activeSection === 'Health Goals' && (
              <>
                {/* Calorie Target */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-on-surface" htmlFor="calorie-target">
                    Daily Calorie Target
                  </label>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setCalorieTarget(Math.max(1000, calorieTarget - 50))}
                      className="w-10 h-10 rounded-2xl bg-surface-container hover:bg-surface-high flex items-center justify-center transition-colors"
                      aria-label="Decrease calorie target"
                    >
                      <Minus size={16} />
                    </button>
                    <input
                      id="calorie-target"
                      type="text"
                      value={`${calorieTarget.toLocaleString()} cal`}
                      readOnly
                      className="input-field text-center font-semibold flex-1 max-w-[180px]"
                    />
                    <button
                      onClick={() => setCalorieTarget(Math.min(5000, calorieTarget + 50))}
                      className="w-10 h-10 rounded-2xl bg-surface-container hover:bg-surface-high flex items-center justify-center transition-colors"
                      aria-label="Increase calorie target"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>

                {/* Weight Goal */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-on-surface">Weight Goal</label>
                  <div className="flex bg-surface-container rounded-full p-1 w-fit">
                    {['Lose', 'Maintain', 'Gain'].map(goal => (
                      <button
                        key={goal}
                        onClick={() => setWeightGoal(goal)}
                        className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                          weightGoal === goal
                            ? 'bg-surface-lowest shadow-sm text-on-surface'
                            : 'text-on-surface-variant hover:text-on-surface'
                        }`}
                        aria-label={`Set weight goal to ${goal}`}
                        aria-pressed={weightGoal === goal}
                      >
                        {goal}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Protein Target */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-on-surface" htmlFor="protein-slider">
                    Protein Target: <span className="text-[#006e2f]">{proteinTarget}g</span>
                  </label>
                  <input
                    id="protein-slider"
                    type="range"
                    min={50}
                    max={250}
                    value={proteinTarget}
                    onChange={(e) => setProteinTarget(Number(e.target.value))}
                    className="w-full h-2 rounded-full appearance-none cursor-pointer
                               bg-surface-highest
                               [&::-webkit-slider-thumb]:appearance-none
                               [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5
                               [&::-webkit-slider-thumb]:rounded-full
                               [&::-webkit-slider-thumb]:bg-gradient-to-br
                               [&::-webkit-slider-thumb]:from-[#006e2f] [&::-webkit-slider-thumb]:to-[#22c55e]
                               [&::-webkit-slider-thumb]:cursor-pointer
                               [&::-webkit-slider-thumb]:shadow-md"
                    aria-label="Protein target slider"
                  />
                  <div className="flex justify-between text-xs text-on-surface-variant">
                    <span>50g</span>
                    <span>250g</span>
                  </div>
                </div>

                {/* Water Goal */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-on-surface" htmlFor="water-goal">
                    Water Goal
                  </label>
                  <select
                    id="water-goal"
                    value={waterGoal}
                    onChange={(e) => setWaterGoal(e.target.value)}
                    className="input-field max-w-[220px]"
                    aria-label="Select water goal"
                  >
                    <option>6 glasses</option>
                    <option>8 glasses</option>
                    <option>10 glasses</option>
                    <option>12 glasses</option>
                  </select>
                </div>

                {/* Activity Level */}
                <div className="space-y-3">
                  <label className="text-sm font-semibold text-on-surface">Activity Level</label>
                  <div className="flex flex-wrap gap-2">
                    {activityLevels.map(level => (
                      <button
                        key={level}
                        onClick={() => setActivityLevel(level)}
                        className={`px-4 py-2.5 rounded-2xl text-sm font-medium transition-all ${
                          activityLevel === level
                            ? 'bg-gradient-to-br from-[#006e2f] to-[#22c55e] text-white shadow-nourish'
                            : 'bg-surface-container text-on-surface-variant hover:bg-surface-high'
                        }`}
                        aria-label={`Set activity level to ${level}`}
                        aria-pressed={activityLevel === level}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Dietary Preferences */}
                <div className="space-y-3">
                  <label className="text-sm font-semibold text-on-surface">Dietary Preferences</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {dietaryOptions.map(diet => (
                      <label
                        key={diet}
                        className={`flex items-center gap-3 px-4 py-3 rounded-2xl cursor-pointer transition-all ${
                          dietaryPrefs.includes(diet)
                            ? 'bg-nourish-100 text-[#006e2f]'
                            : 'bg-surface-container text-on-surface-variant hover:bg-surface-high'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={dietaryPrefs.includes(diet)}
                          onChange={() => toggleDiet(diet)}
                          className="sr-only"
                          aria-label={diet}
                        />
                        <div className={`w-5 h-5 rounded-md flex items-center justify-center border-2 transition-colors ${
                          dietaryPrefs.includes(diet) ? 'bg-[#006e2f] border-[#006e2f]' : 'border-outline-variant'
                        }`}>
                          {dietaryPrefs.includes(diet) && (
                            <svg className="w-3 h-3 text-white" viewBox="0 0 12 12" fill="none">
                              <path d="M2 6L5 9L10 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          )}
                        </div>
                        <span className="text-sm font-medium">{diet}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Allergens */}
                <div className="space-y-3">
                  <label className="text-sm font-semibold text-on-surface">Allergens</label>
                  <div className="flex flex-wrap gap-2">
                    {allergens.map(allergen => (
                      <span
                        key={allergen}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-rose-50 text-rose-700 rounded-full text-sm font-medium"
                      >
                        {allergen}
                        <button
                          onClick={() => removeAllergen(allergen)}
                          className="hover:bg-rose-200 rounded-full p-0.5 transition-colors"
                          aria-label={`Remove ${allergen} allergen`}
                        >
                          <X size={14} />
                        </button>
                      </span>
                    ))}
                    <button
                      className="flex items-center gap-1 px-3 py-1.5 text-[#006e2f] text-sm font-medium rounded-full hover:bg-nourish-100 transition-colors"
                      aria-label="Add allergen"
                    >
                      <Plus size={14} /> Add
                    </button>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-4">
                  <button className="btn-primary flex items-center gap-2" aria-label="Save changes">
                    <Save size={18} /> Save Changes
                  </button>
                  <button className="btn-outline flex items-center gap-2" aria-label="Reset to defaults">
                    <RotateCcw size={18} /> Reset
                  </button>
                </div>
              </>
            )}

            {activeSection !== 'Health Goals' && (
              <div className="py-12 text-center">
                <div className="w-16 h-16 bg-surface-container rounded-2xl mx-auto flex items-center justify-center mb-4">
                  {sidebarItems.find(i => i.label === activeSection)?.icon && (
                    <User size={28} className="text-on-surface-variant" />
                  )}
                </div>
                <p className="text-on-surface-variant font-medium">{activeSection} settings</p>
                <p className="text-sm text-on-surface-variant mt-1">This section is coming soon.</p>
              </div>
            )}
          </div>
        </motion.main>
      </div>
    </div>
  );
}
