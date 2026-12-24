from fastapi import FastAPI, HTTPException
from questions import get_opentdb_questions

app = FastAPI()

@app.get("/questions")
def get_questions():
    game_config = {
        "category": {"id": 9},
        "difficulty": {"name_id": "medium"},
        "type": {"name_id": "multiple"},
        "amount": 5
    }

    questions = get_opentdb_questions(game_config)

    if not questions:
        raise HTTPException(status_code = 502, detail = "Didn't receive questions!")
    return questions