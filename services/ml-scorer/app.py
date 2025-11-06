from fastapi import FastAPI
from pydantic import BaseModel
import random, os

app = FastAPI()

class FeaturesPayload(BaseModel):
    features: dict

@app.post("/score")
async def score(payload: FeaturesPayload):
    f = payload.features or {}
    seed = int(f.get("ts", 0)) % (2**31-1)
    rng = random.Random(seed)
    risk_score = rng.randint(1, 99)
    return {"risk_score": risk_score, "reason_codes": ["velocity","amount"], "top_features": list(f.keys())[:3]}
