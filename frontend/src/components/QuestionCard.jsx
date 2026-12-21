export default function QuestionCard( {question, choices, question_number} ){
    return(
        
        <section className="questionCard-div">
            <div className="question-div">
                <h2 className="question">{question}</h2>
                <h1 className="side">{question_number}</h1>
            </div>

            <div className="choices-div">
                {choices.map((choice, index) => (<button key={index}>{choice}</button>))}
            </div>
        </section>
    );
}

// Okay, so we're gonna make choirces to be a shuffled list of the answers..!