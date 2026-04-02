from fastapi import FastAPI
from pydantic import BaseModel
from typing import List
import torch
from model import FraudModel
from transformers import pipeline

app = FastAPI()

model = FraudModel()
model.load_state_dict(torch.load("fraud_model.pth"))
model.eval()


generator = pipeline("text-generation", model="tiiuae/falcon-rw-1b")

class InputData(BaseModel):
    data: List[float]


@app.post("/predict")
def predict(input: InputData):
    x = torch.tensor([input.data], dtype=torch.float32)

    with torch.no_grad():
        prob = model(x).item()


    if prob >= 0.7:
        label = "Fraud"
        risk = "High"
    elif prob >= 0.4:
        label = "Review"
        risk = "Medium"
    else:
        label = "Normal"
        risk = "Low"

   
    amount = input.data[-2]
    time = input.data[-1]

  
    explanation = generate_explanation(prob, risk, amount, time)

    return {
        "fraud_probability": prob,
        "prediction": label,
        "risk_level": risk,
        "explanation": explanation
    }


def generate_explanation(prob, risk, amount, time):

    facts = []

    if prob > 0.7:
        facts.append("high fraud probability")

    if amount > 100:
        facts.append("large transaction amount")

    if risk == "High":
        facts.append("classified as high risk")

    if time < 10000:
        facts.append("transaction occurred at an unusual time")

    fact_text = ", ".join(facts)

    prompt = f"""
Transaction analysis:
- {fact_text}

Explain in exactly 2 short sentences why this transaction is risky.
Use only the given information.
Do not mention seller, buyer, or unknown entities.
"""

    result = generator(
        prompt,
        max_new_tokens=50,
        do_sample=False,
        temperature=0.2,
        repetition_penalty=1.5
    )

    text = result[0]["generated_text"].replace(prompt, "").strip()

    lines = text.split(".")
    unique = list(dict.fromkeys(lines))  

    return ". ".join(unique[:2]).strip() + "."