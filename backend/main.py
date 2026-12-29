from fastapi import FastAPI, HTTPException
from questions import get_opentdb_questions
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=["http://localhost:5173", "https://quiz-me-dev.vercel.app"], allow_methods=["*"], allow_headers=["*"])

@app.get("/questions")
def get_questions():
    game_config = {
        "category": {"id": 22},
        "difficulty": {"name_id": "medium"},
        "type": {"name_id": "multiple"},
        "amount": 5
    }

    questions = get_opentdb_questions(game_config)

    if not questions:
        raise HTTPException(status_code = 502, detail = "Didn't receive questions!")
    return questions