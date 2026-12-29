import DifficultySelector from './DifficultySelector';
import CategorySelector from './CategorySelector';
import AmountStepper from './AmountStepper';

export default function QuizConfig({game_mode}){
    // disable start quiz button and add conditional rednering and logic
    return(
        <>
        <CategorySelector/>
        <div className='amount-difficulty'>
            <AmountStepper/>
            <DifficultySelector/>
        </div>
        <button className='reg-buttons start-quiz-btn'>Start Quiz ➜ </button>
        </>
    );
}
