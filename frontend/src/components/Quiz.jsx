import { useState } from 'react';
import { getQuestions } from "../services/quizApi";
import QuestionCard from "./QuestionCard";
import ErrorPage from "./ErrorPage";
import Result from "./Result";
import QuizConfig from './QuizConfig';

export default function Quiz({setActivePage}){
    const [questions, setQuestions] = useState([]);
    const [questionIndex, setQuestionIndex] = useState(0);
    const [hasError, setHasError] = useState(false);

    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [isCorrect, setIsCorrect] = useState(null);
    
    const [correctlyAnswered, setCorrectlyAnswered] = useState([]);
    const [wronglyAnswered, setWronglyAnswered] = useState([]);

    async function startQuiz() {
        try {
            setHasError(false);
            const fetchedQuestions = await getQuestions();
            setQuestions(fetchedQuestions);
            setQuestionIndex(0);
            setSelectedAnswer(null);
            setIsCorrect(null);
            setCorrectlyAnswered([]);
            setWronglyAnswered([]);
        }
        catch(err){
            setHasError(true);
        }
    }

    function nextQuestion(){
        setSelectedAnswer(null);
        setIsCorrect(null);
        setQuestionIndex(questionIndex+1);
    }

    function updateResults(){

        const result = selectedAnswer===currentQuestion.answer;
        setIsCorrect(result);

        if (result){
            setCorrectlyAnswered((prev) => [...prev, currentQuestion]);

        }
        else{
            setWronglyAnswered((prev) => [...prev, currentQuestion]);
        }
    }




    if (hasError === true) {
        return(
            <ErrorPage/>
        );
    }

    if (questions.length === 0){
        return(
            <button onClick={startQuiz}>Start Quiz</button> 
        ); //gonna move all this later
    }

    const currentQuestion = questions[questionIndex];
    return(
    <>

    {isCorrect === null &&
    <>
        <QuestionCard question={currentQuestion.question_statement} options={currentQuestion.options} questionIndex={questionIndex} correctAnswer={currentQuestion["answer"]} selectedAnswer={selectedAnswer} setSelectedAnswer={setSelectedAnswer}/>    
        <button className="reg-buttons next-button" onClick={updateResults} disabled={selectedAnswer===null} >Submit ➜ </button>
    </>}

    {isCorrect!== null &&
    
    <>
        <Result isCorrect={isCorrect} question_statement={currentQuestion.question_statement} correctAnswer={currentQuestion.answer} nextQuestion={nextQuestion}/>
    </>
    }
    </>
);

}
