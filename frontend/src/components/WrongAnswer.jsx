export default function WrongAnswer({question, correct_answer}){
    return(
        <section className="result">
            <h2 className="result-title result-wrong">Wrong Answer</h2>
            <p className="question">{question}</p>
            <p className="result-msg">The correct answer is {correct_answer}!</p>
        </section>
    );
}