import placeholderImg from '../assets/images/placeholder.jfif'

export default function QuestionCard( {question, choices, question_number} ){
    return(
        
        <section className="question-card">

            <div className="question-content">

                <h2 className="question-text">{question}</h2>
                <img src= {placeholderImg} alt="placeholder" className="question-img" />

            </div>

            <div className="choices">
                
                {choices.map((choice, index) => (<button className='reg-buttons' key={index}>{choice}</button>))}

            </div>

        </section>
    );
}

// Okay, so we're gonna make choirces to be a shuffled list of the answers..!