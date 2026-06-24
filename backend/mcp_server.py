import requests
from config import OPENROUTER_API_KEY, MODEL
from tools import calculate_savings, suggest_sip, emergency_fund, financial_health_score
from memory import save_user

def call_llm(prompt):
    url = "https://openrouter.ai/api/v1/chat/completions"

    headers = {
        "Authorization": f"Bearer {OPENROUTER_API_KEY}",
        "Content-Type": "application/json"
    }

    data = {
        "model": MODEL,
        "messages": [
            {"role": "user", "content": prompt}
        ]
    }

    response = requests.post(url, headers=headers, json=data)

    try:
        res_json = response.json()
        return res_json["choices"][0]["message"]["content"]
    except Exception as e:
        return f"Error from API: {response.text}"

    response = requests.post(url, headers=headers, json=data)
    return response.json()["choices"][0]["message"]["content"]

def process_query(user_id, salary, expenses):
    save_user(user_id, {"salary": salary, "expenses": expenses})

    savings = calculate_savings(salary, expenses)
    sip = suggest_sip(savings)
    fund = emergency_fund(expenses)
    score = financial_health_score(salary, expenses)

    prompt = f"""
    You are a financial advisor for an Indian user.

    Salary: {salary}
    Expenses: {expenses}
    Savings: {savings}
    SIP: {sip}
    Emergency Fund: {fund}
    Score: {score}/10

    Give simple, practical advice in 5 points.
    """

    advice = call_llm(prompt)

    return {
        "savings": savings,
        "sip": sip,
        "emergency_fund": fund,
        "score": score,
        "advice": advice
    }