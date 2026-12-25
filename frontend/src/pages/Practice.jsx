import QuestionCard from "../components/QuestionCard";
import Quiz from "../components/Quiz";
import Result from "../components/Result";
let question = "Which of these countries is located the FURTHEST away from the South China Sea?";
let choices = ["Bangladesh", "Malaysia", "Vietnam", "Philippines"];
let question_number = 1;
let correct_answer = "Bangladesh"
let isCorrect = false

export default function Practice(){
    return(
        <>
            <Quiz/>
            {/* <QuestionCard question={question} choices={choices} question_number={question_number}/> */}

            {/* <Result isCorrect={isCorrect} question={question} correct_answer={correct_answer}/> */}
        </>
    );
}

