from dotenv import load_dotenv
load_dotenv()

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
from transformers import pipeline
import google.generativeai as genai
import os


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


print("Loading emotion model...")
classifier = pipeline(
    "text-classification",
    model="j-hartmann/emotion-english-distilroberta-base",
    return_all_scores=True
)
print("Model loaded!")


genai.configure(api_key=os.environ["GOOGLE_API_KEY"])
model = genai.GenerativeModel("gemini-pro")



class AnalyzeRequest(BaseModel):
    text: str

class Message(BaseModel):
    sender: str  
    text: str

class ChatRequest(BaseModel):
    message: str
    mental_state: str
    history: List[Message]



@app.post("/analyze")
def analyze(req: AnalyzeRequest):
    results = classifier(req.text)
    scores = results[0]

    best = max(scores, key=lambda x: x["score"])
    emotion = best["label"].lower()
    confidence = round(best["score"] * 100)

    emotion_map = {
        "joy": "Normal",
        "neutral": "Normal",
        "surprise": "Normal",
        "anger": "Stressed",
        "disgust": "Stressed",
        "fear": "Anxious",
        "sadness": "Depressed",
    }

    mental_state = emotion_map.get(emotion, "Normal")

    explanations = {
        "Normal": "Your text reflects a balanced and stable emotional state.",
        "Stressed": "Your text shows language patterns commonly associated with stress.",
        "Anxious": "Your text shows language patterns associated with worry or anxiety.",
        "Depressed": "Your text shows language patterns associated with low mood.",
    }

    return {
        "mental_state": mental_state,
        "confidence": confidence,
        "explanation": explanations[mental_state]
    }



@app.post("/chat")
def chat(req: ChatRequest):
    
    system_prompt = f"""
You are a supportive mental health assistant.
The user's current mental state is: {req.mental_state}.

Rules:
- Be empathetic and calm.
- Do NOT provide medical diagnosis.
- Do NOT suggest medication.
- Offer gentle coping strategies if appropriate.
- Encourage seeking professional help when needed.
"""

    
    conversation = system_prompt + "\n"

    for msg in req.history:
        role = "User" if msg.sender == "user" else "Assistant"
        conversation += f"{role}: {msg.text}\n"

    conversation += f"User: {req.message}\nAssistant:"

    
    response = model.generate_content(conversation)

    return {
        "reply": response.text
    }