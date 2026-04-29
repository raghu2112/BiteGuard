from typing import List, Dict
from backend.models.domain import MealLog

class BehaviorAI:
    def analyze_patterns(self, meals: List[MealLog]) -> Dict:
        if not meals:
            return {"insights": "No data yet. Start logging meals to get personalized insights!", "score": 100, "late_night_meals": 0, "overall_health_trend": "Neutral"}

        late_night_count = sum(1 for m in meals[-20:] if m.timestamp.hour >= 22 or m.timestamp.hour <= 4)

        summary = []
        if late_night_count > 3:
            summary.append("Frequent late-night eating detected.")
        if len(meals) < 15:
            summary.append("You might be skipping meals.")

        insights = " ".join(summary) if summary else "Great consistency!"

        return {
            "insights": insights,
            "late_night_meals": late_night_count,
            "overall_health_trend": "Improving" if late_night_count < 2 else "Needs focus"
        }
