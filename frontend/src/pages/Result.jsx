import WrongAnswer from "../components/WrongAnswer";
import CorrectAnswer from "../components/CorrectAnswer";

export default function Result( {isCorrect, question, correct_answer} ){
    return(

        <section>

        {isCorrect === true && <CorrectAnswer question={question} correct_answer={correct_answer} /> }

        {isCorrect === false && <WrongAnswer question={question} correct_answer={correct_answer} /> }
        
        <button className="reg-buttons next-button">Next ➜ </button>
        </section>
    );
}