export default function CorrectAnswer({question, correct_answer}){
    return(
        <section className="result">
            <h2 className="result-title result-correct">Correct Answer</h2>
            <p className="question">{question}</p>
            <p className="result-msg">{correct_answer} is correct!</p>
        </section>
    );
}