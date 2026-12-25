import GotCorrect from "./GotCorrect";
import GotWrong from "./GotWrong";

export default function Result( {isCorrect, question_statement, correctAnswer, nextQuestion} ){
    return(

        <section>

        {isCorrect === true && <GotCorrect question_statement={question_statement} correctAnswer={correctAnswer} /> }

        {isCorrect === false && <GotWrong question_statement={question_statement} correctAnswer={correctAnswer} /> }
        
        <button className="reg-buttons next-button" onClick={nextQuestion} >Next ➜</button>
        </section>
    );
}