user_memory = {}

def save_user(user_id, data):
    user_memory[user_id] = data

def get_user(user_id):
    return user_memory.get(user_id, {})