import { useState } from "react";

export default function DifficultySelector({difficultyIndex, setDifficultIndex}){

    const difficulties = ["easy", "medium", "hard"];
    // const [difficultyIndex, setDifficultIndex] = useState(1);

    return(
        <section className="difficulty-selector">
            <h2 className="config-prompt">Select a Difficulty Level</h2>
            <input className="difficulty-slider" type="range" min={0} max={2} step={1} value={difficultyIndex} onChange={(e)=> setDifficultIndex(Number(e.target.value))}/>
            <div className="difficulty-labels">
                {difficulties.map( (difficulty, index) => <p className={difficultyIndex === index ? "difficulty-label active-difficulty" : "difficulty-label"} key={difficulty}>{difficulty}</p> )}
            </div>
        </section>
    );
}