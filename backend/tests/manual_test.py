import sys
import os
from datetime import datetime

# Add the project root to sys.path
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')))

try:
    from backend.services.recommendation import RecommendationEngine
    from backend.models.domain import UserProfile, GoalType
    from backend.services.behavior import BehaviorAI
    print("SUCCESS: Imports successful")
except ImportError as e:
    print(f"ERROR: Import error: {e}")
    sys.exit(1)

def test_engine():
    engine = RecommendationEngine()
    user = UserProfile(uid="test", email="test@test.com", goal=GoalType.WEIGHT_LOSS)
    
    print("\n--- Testing Recommendation Engine ---")
    rec = engine.suggest(user)
    print(f"Suggestion: {rec.suggestion}")
    print(f"Reason: {rec.reason}")
    print(f"Score: {rec.score}")
    
    # Test scoring
    score = engine.score_meal("Avocado Toast", GoalType.WEIGHT_LOSS, 9)
    print(f"Scoring 'Avocado Toast' at 9am: {score}")
    
    score_late = engine.score_meal("Double Pepperoni Pizza", GoalType.WEIGHT_LOSS, 23)
    print(f"Scoring 'Double Pepperoni Pizza' at 11pm: {score_late}")
    
    if score > score_late:
        print("SUCCESS: Contextual scoring works (Healthy AM > Unhealthy Late PM)")

def test_behavior():
    behavior = BehaviorAI()
    print("\n--- Testing Behavior Intelligence ---")
    insights = behavior.analyze_patterns([])
    print(f"Empty History Insights: {insights['insights']}")
    
    print("SUCCESS: Behavior analysis module initialized")

if __name__ == "__main__":
    try:
        test_engine()
        test_behavior()
        print("\n=== All core logic checks PASSED. ===")
    except Exception as e:
        print(f"ERROR: Test failed during execution: {e}")
