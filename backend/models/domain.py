from datetime import datetime
from enum import Enum
from typing import List, Optional
from pydantic import BaseModel, Field

class GoalType(str, Enum):
    WEIGHT_LOSS = "weight_loss"
    MUSCLE_GAIN = "muscle_gain"
    DIABETIC = "diabetic"
    BALANCED = "balanced"

class MealType(str, Enum):
    BREAKFAST = "breakfast"
    LUNCH = "lunch"
    DINNER = "dinner"
    SNACK = "snack"

class UserProfile(BaseModel):
    uid: str
    email: str
    goal: GoalType = GoalType.BALANCED
    health_score: float = 100.0
    streak: int = 0

class MealLog(BaseModel):
    id: Optional[str] = None
    user_id: str
    name: str
    calories: int
    protein: float
    carbs: float
    fat: float
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    health_score: float
    location: Optional[dict] = None

class Recommendation(BaseModel):
    suggestion: str
    reason: str
    score: float
    meal_type: MealType
