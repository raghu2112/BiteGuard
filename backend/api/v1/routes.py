from fastapi import APIRouter, Body
from backend.models.domain import UserProfile, MealLog, Recommendation, GoalType
from backend.services.recommendation import RecommendationEngine
from backend.services.behavior import BehaviorAI

router = APIRouter()
rec_engine = RecommendationEngine()
behavior_ai = BehaviorAI()

MOCK_USER = UserProfile(uid="123", email="user@example.com", goal=GoalType.WEIGHT_LOSS)

@router.get("/recommend", response_model=Recommendation)
async def get_recommendation():
    return rec_engine.suggest(MOCK_USER)

@router.post("/log-meal")
async def log_meal(meal: MealLog = Body(...)):
    meal.health_score = rec_engine.score_meal(meal.name, MOCK_USER.goal, meal.timestamp.hour)
    return {"status": "success", "meal": meal}

@router.get("/insights")
async def get_insights():
    mock_meals = []
    return behavior_ai.analyze_patterns(mock_meals)
