from datetime import datetime
from typing import List, Dict
from backend.models.domain import GoalType, MealType, Recommendation, UserProfile

class RecommendationEngine:
    SUGGESTIONS = {
        GoalType.WEIGHT_LOSS: {
            MealType.BREAKFAST: ("Greek Yogurt with Berries", "High protein, low calorie", 95.0),
            MealType.LUNCH: ("Quinoa Salad", "Fiber rich and filling", 90.0),
            MealType.DINNER: ("Grilled Salmon with Asparagus", "High Omega-3, low carb", 92.0),
            MealType.SNACK: ("A handful of Almonds", "Healthy fats, portion controlled", 85.0),
        },
        GoalType.MUSCLE_GAIN: {
            MealType.BREAKFAST: ("Egg omelette with Spinach", "High protein start", 92.0),
            MealType.LUNCH: ("Chicken Breast & Rice", "Classic clean bulk meal", 95.0),
            MealType.DINNER: ("Lean Beef Stir-fry", "Quality protein for recovery", 88.0),
            MealType.SNACK: ("Protein Shake & Banana", "Quick anabolic fuel", 90.0),
        },
        GoalType.DIABETIC: {
            MealType.BREAKFAST: ("Steel-cut Oats with Cinnamon", "Low glycemic, steady energy", 93.0),
            MealType.LUNCH: ("Lentil Soup with Vegetables", "High fiber, blood sugar friendly", 91.0),
            MealType.DINNER: ("Baked Fish with Steamed Greens", "Lean protein, low carb", 94.0),
            MealType.SNACK: ("Hummus with Celery Sticks", "Slow-release carbs", 87.0),
        },
        GoalType.BALANCED: {
            MealType.BREAKFAST: ("Avocado Toast with Poached Egg", "Balanced macros to start", 90.0),
            MealType.LUNCH: ("Mediterranean Bowl", "Heart-healthy, well-rounded", 88.0),
            MealType.DINNER: ("Grilled Chicken with Sweet Potato", "Clean and satisfying", 89.0),
            MealType.SNACK: ("Mixed Fruit & Nuts", "Natural energy boost", 86.0),
        },
    }

    @staticmethod
    def get_meal_type(hour: int) -> MealType:
        if 5 <= hour < 11: return MealType.BREAKFAST
        if 11 <= hour < 16: return MealType.LUNCH
        if 16 <= hour < 20: return MealType.DINNER
        return MealType.SNACK

    @staticmethod
    def score_meal(meal_name: str, goal: GoalType, hour: int) -> float:
        score = 80.0
        healthy = ["salad", "oats", "chicken", "protein", "fish", "veg", "fruit", "yogurt", "egg"]
        unhealthy = ["burger", "pizza", "soda", "fries", "cake", "sweet", "candy", "ice cream"]
        name_lower = meal_name.lower()
        if any(w in name_lower for w in healthy): score += 15
        if any(w in name_lower for w in unhealthy): score -= 40
        if hour >= 22 and any(w in name_lower for w in unhealthy): score -= 20
        if goal == GoalType.WEIGHT_LOSS and any(w in name_lower for w in unhealthy): score -= 10
        return max(0.0, min(100.0, score))

    def suggest(self, user: UserProfile) -> Recommendation:
        hour = datetime.now().hour
        meal_type = self.get_meal_type(hour)
        goal_data = self.SUGGESTIONS.get(user.goal, self.SUGGESTIONS[GoalType.BALANCED])
        s, r, sc = goal_data[meal_type]
        return Recommendation(suggestion=s, reason=r, score=sc, meal_type=meal_type)
