import DifficultySelector from './DifficultySelector';
import CategorySelector from './CategorySelector';
import AmountStepper from './AmountStepper';

export default function QuizConfig({game_mode}){
    return(
        <>
        <CategorySelector/>
        <div className='amount-difficulty'>
            <AmountStepper/>
            <DifficultySelector/>
        </div>
        <button>Start Quiz ➜ </button>
        </>
    );
}