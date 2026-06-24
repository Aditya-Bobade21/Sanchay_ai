def calculate_savings(salary, expenses):
    return salary - expenses

def suggest_sip(savings):
    return round(savings * 0.3, 2)

def emergency_fund(expenses):
    return expenses * 6

def financial_health_score(salary, expenses):
    savings = salary - expenses
    score = 0

    if savings > 0.2 * salary:
        score += 2
    if savings > 0:
        score += 2
    if expenses < salary:
        score += 2

    return min(score, 10)