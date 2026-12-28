import placeholderImg from '../assets/images/placeholder.jfif'

export default function QuestionCard( {question, options, questionIndex, selectedAnswer, setSelectedAnswer} ){
    return(
        
        <section className="question-card">

            <div className="question-content">
                <div>
                    <p className='question-number'>QUESTION {questionIndex+1}</p>
                    <h2 className="question-text">{question}</h2>
                </div>
                {/* <img src= {placeholderImg} alt="placeholder" className="question-img" /> */}

            </div>

            <div className="options">
                
                {options.map((option, index) => (<button className={selectedAnswer === option?"reg-buttons selected" : "reg-buttons"} key={index} onClick={() => setSelectedAnswer(option)}>{option}</button>))}

            </div>

        </section>
    );
}