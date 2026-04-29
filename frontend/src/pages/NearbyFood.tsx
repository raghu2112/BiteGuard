import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Star, Filter, Map, List, Navigation, ChevronRight } from 'lucide-react';

const distanceFilters = ['1 km', '3 km', '5 km'];
const cuisineFilters = ['Indian', 'Mediterranean', 'Asian', 'Salads'];
const ratingFilters = ['4+ ⭐', '3+ ⭐'];

const restaurants = [
  { name: 'Green Bowl Cafe', cuisine: 'Salads & Bowls', rating: 4.7, distance: '0.5 km', grade: 'A+', dish: 'Quinoa Power Bowl', gradeColor: 'bg-nourish-500 text-white' },
  { name: 'Fresh & Fit Kitchen', cuisine: 'Health Food', rating: 4.5, distance: '0.8 km', grade: 'A', dish: 'Grilled Chicken Wrap', gradeColor: 'bg-nourish-400 text-white' },
  { name: 'Salad Stories', cuisine: 'Mediterranean', rating: 4.3, distance: '1.2 km', grade: 'A', dish: 'Greek Garden Salad', gradeColor: 'bg-nourish-400 text-white' },
  { name: 'The Protein Bar', cuisine: 'Fitness Meals', rating: 4.6, distance: '1.5 km', grade: 'A+', dish: 'Lean Muscle Plate', gradeColor: 'bg-nourish-500 text-white' },
  { name: 'NutriBlend', cuisine: 'Smoothies & Juices', rating: 4.2, distance: '2.1 km', grade: 'B+', dish: 'Green Detox Smoothie', gradeColor: 'bg-teal-500 text-white' },
];

export default function NearbyFood() {
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');
  const [activeDistance, setActiveDistance] = useState('3 km');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="section-title">Nearby Healthy Food</h1>
            <p className="section-subtitle">Find nutritious options around you</p>
          </div>
          <div className="flex bg-surface-container rounded-full p-1">
            <button
              onClick={() => setViewMode('map')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                viewMode === 'map' ? 'bg-surface-lowest shadow-sm text-on-surface' : 'text-on-surface-variant'
              }`}
              aria-label="Map view"
              aria-pressed={viewMode === 'map'}
            >
              <Map size={16} /> Map
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                viewMode === 'list' ? 'bg-surface-lowest shadow-sm text-on-surface' : 'text-on-surface-variant'
              }`}
              aria-label="List view"
              aria-pressed={viewMode === 'list'}
            >
              <List size={16} /> List
            </button>
          </div>
        </div>
      </motion.div>

      {/* Search Bar */}
      <motion.div
        className="flex gap-3"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="flex-1 relative">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" />
          <input
            type="text"
            placeholder="Search restaurants, cuisines..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-field pl-11"
            aria-label="Search restaurants"
          />
        </div>
        <button
          className="px-4 py-3 bg-surface-lowest rounded-2xl hover:bg-surface-container transition-colors flex items-center gap-2"
          aria-label="Open filters"
        >
          <Filter size={18} className="text-on-surface-variant" />
          <span className="text-sm font-medium text-on-surface-variant hidden sm:inline">Filters</span>
        </button>
      </motion.div>

      {/* Filter Chips */}
      <motion.div
        className="flex flex-wrap gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
      >
        {distanceFilters.map(d => (
          <button
            key={d}
            onClick={() => setActiveDistance(d)}
            className={activeDistance === d ? 'chip-active' : 'chip-inactive'}
            aria-label={`Filter by ${d} distance`}
          >
            {d}
          </button>
        ))}
        <span className="w-px h-8 bg-outline-variant self-center mx-1" />
        {cuisineFilters.map(c => (
          <button key={c} className="chip-inactive" aria-label={`Filter by ${c} cuisine`}>
            {c}
          </button>
        ))}
        <span className="w-px h-8 bg-outline-variant self-center mx-1" />
        {ratingFilters.map(r => (
          <button key={r} className="chip-inactive" aria-label={`Filter by ${r} rating`}>
            {r}
          </button>
        ))}
      </motion.div>

      {/* Content */}
      <motion.div
        className={viewMode === 'map' ? 'grid lg:grid-cols-5 gap-6' : ''}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {/* Map Area */}
        {viewMode === 'map' && (
          <div className="lg:col-span-3 relative">
            <div className="w-full h-[500px] bg-surface-container rounded-3xl overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-nourish-100/50 via-surface-container to-teal-50/30 flex items-center justify-center">
                <div className="text-center space-y-3">
                  <div className="w-16 h-16 bg-surface-lowest rounded-2xl mx-auto flex items-center justify-center shadow-nourish">
                    <MapPin size={28} className="text-[#006e2f]" />
                  </div>
                  <p className="text-sm text-on-surface-variant font-medium">Google Maps Integration</p>
                  <p className="text-xs text-on-surface-variant">5 healthy restaurants within {activeDistance}</p>
                </div>
              </div>
              {/* Map pins */}
              {[
                { top: '25%', left: '35%' },
                { top: '40%', left: '55%' },
                { top: '55%', left: '30%' },
                { top: '35%', left: '70%' },
                { top: '65%', left: '60%' },
              ].map((pos, i) => (
                <div
                  key={i}
                  className="absolute w-8 h-8 -translate-x-1/2 -translate-y-1/2 bg-nourish-500 rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:scale-110 transition-transform"
                  style={{ top: pos.top, left: pos.left }}
                >
                  <MapPin size={14} className="text-white" />
                </div>
              ))}
              {/* Recenter Button */}
              <button
                className="absolute bottom-4 right-4 p-3 bg-surface-lowest rounded-2xl shadow-nourish hover:shadow-nourish-lg transition-shadow"
                aria-label="Recenter map"
              >
                <Navigation size={18} className="text-[#006e2f]" />
              </button>
            </div>
          </div>
        )}

        {/* Restaurant List */}
        <div className={viewMode === 'map' ? 'lg:col-span-2 space-y-3 max-h-[500px] overflow-y-auto' : 'grid sm:grid-cols-2 lg:grid-cols-3 gap-4'}>
          {restaurants.map((restaurant, i) => (
            <motion.div
              key={restaurant.name}
              className="card hover:shadow-nourish-lg transition-all duration-300 cursor-pointer group"
              initial={{ opacity: 0, x: viewMode === 'map' ? 20 : 0, y: viewMode === 'list' ? 20 : 0 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ delay: 0.3 + i * 0.05 }}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-semibold text-on-surface group-hover:text-[#006e2f] transition-colors">
                    {restaurant.name}
                  </h3>
                  <span className="text-xs text-on-surface-variant">{restaurant.cuisine}</span>
                </div>
                <div className={`w-9 h-9 ${restaurant.gradeColor} rounded-xl flex items-center justify-center text-xs font-bold shrink-0`}>
                  {restaurant.grade}
                </div>
              </div>

              <div className="flex items-center gap-3 text-sm text-on-surface-variant mb-3">
                <div className="flex items-center gap-1">
                  <Star size={14} className="text-amber-400 fill-amber-400" />
                  <span className="font-medium text-on-surface">{restaurant.rating}</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <MapPin size={14} />
                  <span>{restaurant.distance}</span>
                </div>
              </div>

              <p className="text-xs text-on-surface-variant mb-3">
                Popular: <span className="font-medium text-on-surface">{restaurant.dish}</span>
              </p>

              <button
                className="text-sm font-semibold text-[#006e2f] flex items-center gap-1 hover:gap-2 transition-all"
                aria-label={`View menu for ${restaurant.name}`}
              >
                View Menu <ChevronRight size={14} />
              </button>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
