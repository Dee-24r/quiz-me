import { useState } from React;
import { getQuestions } from "../services/quizApi";
import QuestionCard from "./QuestionCard";

export default function Quiz(){
    const [questions, setQuestions] = useState([]);
    const [questionIndex, setQuestionIndex] = useState(0);
    const [error, setError] = useState(false);
    
    async function startQuiz() {
        try {
            setError(false);
            const fetchedQuestions = await getQuestions();
            setQuestions(fetchedQuestions);
            setQuestionIndex(0);
        }
        catch(err){
            setError(true);
        }
    }

    return(

        <QuestionCard question={question} choices={choices} question_number={question_number}/>

    );

    const currentQuestion = questions[questionIndex];
}


    