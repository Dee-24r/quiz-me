import DifficultySelector from './DifficultySelector';
import CategorySelector from './CategorySelector';
import AmountStepper from './AmountStepper';

export default function QuizConfig({game_mode}){
    const [selectedCateg, setSelectedCateg] = useState(null);
    const [selectedSubCateg, setSelectedSubCateg] = useState(null);
    
    const [difficultyIndex, setDifficultIndex] = useState(1);

    // disable start quiz button and add conditional rednering and logic
    return(
        <>
            <CategorySelector/>
            
            {game_mode === 'Practice' &&
            <div className='amount-difficulty'>
                <AmountStepper/>
                <DifficultySelector difficultyIndex={difficultyIndex} setDifficultIndex={setDifficultIndex} />
             </div>
            }

            const canStart = cate
            <button className='reg-buttons start-quiz-btn' disabled={canStart}> `Start Quiz ➜ </button>
        </>
    );
}
