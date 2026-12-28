import DifficultySlider from './DifficultySlider';
import CategorySelector from './CategorySelector';
import AmountStepper from './AmountStepper';

export default function QuizConfig({game_mode}){
    return(
        <>
        <CategorySelector/>
        <div className='amount-difficulty'>
            <AmountStepper/>
            <DifficultySlider/>
        </div>
        </>
    );
}