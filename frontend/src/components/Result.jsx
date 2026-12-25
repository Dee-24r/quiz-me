import GotCorrect from "./GotCorrect";
import GotWrong from "./GotWrong";

export default function Result( {isCorrect, question_statement, correctAnswer} ){
    return(

        <section>

        {isCorrect === true && <GotCorrect question_statement={question_statement} correctAnswer={correctAnswer} /> }

        {isCorrect === false && <GotWrong question_statement={question_statement} correctAnswer={correctAnswer} /> }
        
        <button className="reg-buttons next-button">Next ➜ </button>
        </section>
    );
}