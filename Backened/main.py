
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from pathlib import Path
import joblib
import numpy as np

BASE_DIR = Path(__file__).resolve().parent

MODEL_PATH = BASE_DIR / "models" / "ann_model.pkl"

model = joblib.load(MODEL_PATH)

app = FastAPI(
    title="CVD Detection API",
    description="Cardiovascular Disease Prediction using ANN",
    version="1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"]
)


class PatientData(BaseModel):
    age: float = Field(gt=0, le=120)
    gender: int = Field(ge=1, le=2)
    height: float = Field(gt=0, le=250)
    weight: float = Field(gt=0, le=500)
    ap_hi: int
    ap_lo: int
    cholesterol: int = Field(ge=1, le=3)
    gluc: int = Field(ge=1, le=3)
    smoke: int = Field(ge=0, le=1)
    alco: int = Field(ge=0, le=1)
    active: int = Field(ge=0, le=1)


@app.get("/")
def home():
    return {
        "status": "success",
        "message": "CVD Detection API is running"
    }


@app.post("/predict")
def predict(data: PatientData):

    try:
        features = np.array([[
            data.age,
            data.gender,
            data.height,
            data.weight,
            data.ap_hi,
            data.ap_lo,
            data.cholesterol,
            data.gluc,
            data.smoke,
            data.alco,
            data.active
        ]])

        prediction = int(model.predict(features)[0])

        probabilities = model.predict_proba(features)[0]

        positive_index = list(model.classes_).index(1)

        probability = float(probabilities[positive_index])

        return {
            "status": "success",
            "prediction": prediction,
            "probability": round(probability * 100, 2),
            "result": (
                "Positive prediction"
                if prediction == 1
                else "Negative prediction"
            )
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )
