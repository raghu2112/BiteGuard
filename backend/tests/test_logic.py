import pytest
from ..services.recommendation import RecommendationEngine
from ..models.domain import GoalType, UserProfile

@pytest.fixture
def engine():
    return RecommendationEngine()

def test_meal_scoring_healthy(engine):
    score = engine.score_meal("Chicken Avocado Salad", GoalType.WEIGHT_LOSS, 13)
    assert score > 85.0

def test_meal_scoring_unhealthy(engine):
    score = engine.score_meal("Double Cheese Pizza with Soda", GoalType.BALANCED, 20)
    assert score < 60.0

def test_late_night_penalty(engine):
    healthy_score = engine.score_meal("Burger", GoalType.BALANCED, 13)
    late_score = engine.score_meal("Burger", GoalType.BALANCED, 23)
    assert late_score < healthy_score

def test_recommendation_logic(engine):
    user = UserProfile(uid="test", email="test@test.com", goal=GoalType.MUSCLE_GAIN)
    rec = engine.suggest(user)
    assert rec.score >= 80.0
    assert "Protein" in rec.suggestion or "Chicken" in rec.suggestion or "Egg" in rec.suggestion
