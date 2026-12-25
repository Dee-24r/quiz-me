export default function GotCorrect({question_statement, correctAnswer}){
    return(
        <section className="result">
            <h2 className="result-title result-correct">Correct Answer</h2>
            <p className="question-statement">{question_statement}</p>
            <p className="result-msg">{correctAnswer} is correct!</p>
        </section>
    );
}