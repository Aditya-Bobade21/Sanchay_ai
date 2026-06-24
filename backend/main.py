from dotenv import load_dotenv
load_dotenv()
from fastapi import FastAPI
from groq import Groq
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()   # 👈 THIS LINE IS MUST

# CORS (important for frontend)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Groq client
import os
client = Groq(api_key=os.environ.get("GROQ_API_KEY"))

# AI function
def get_ai_advice(salary, expenses):
    try:
        prompt = f"""
        My monthly salary is ₹{salary} INR and expenses are ₹{expenses} INR.
        Give financial advice in Indian context.
        IMPORTANT:
        - Give answer in numbered points (1, 2, 3...)
        - Each point should be on a NEW LINE
        - Leave one blank line between each point- Do NOT use *, **, or markdown
        - Keep it clean and readable
        Example format:
        1. First advice:
        
        Explanation...
        
        2. Second advice:
        
        Explanation..."""

        response = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[
                {"role": "user", "content": prompt}
            ]
        )

        advice = response.choices[0].message.content

        return advice

    except Exception as e:
        return f"AI Error: {str(e)}"


# API route
@app.post("/chat")
def chat(data: dict):
    salary = data.get("salary")
    expenses = data.get("expenses")

    savings = salary - expenses
    sip = savings * 0.2
    emergency = expenses * 6
    score = int((savings / salary) * 10)

    advice = get_ai_advice(salary, expenses)

    return {
        "savings": savings,
        "sip": sip,
        "emergency_fund": emergency,
        "score": score,
        "advice": advice
    }