export default function GotWrong({question_statement, correctAnswer}){
    return(
        <section className="result">
            <h2 className="result-title result-wrong">Wrong Answer</h2>
            <p className="question-statement">{question_statement}</p>
            <p className="result-msg">The correct answer is {correctAnswer}!</p>
        </section>
    );
}