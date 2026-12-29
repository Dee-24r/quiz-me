import QuestionCard from "../components/QuestionCard";
import Quiz from "../components/Quiz";
import QuizConfig from "../components/QuizConfig";
import Result from "../components/Result";
let question = "Which of these countries is located the FURTHEST away from the South China Sea?";
let choices = ["Bangladesh", "Malaysia", "Vietnam", "Philippines"];
let question_number = 1;
let correct_answer = "Bangladesh"
let isCorrect = false

export default function Practice(){
    return(
        <>
            <QuizConfig game_mode={"Practice"}/>
            <Quiz/>
        </>
    );
}

