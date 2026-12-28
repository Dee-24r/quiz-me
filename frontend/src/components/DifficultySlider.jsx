import { useState } from "react";

export default function DifficultySlider(){

    const difficulties = ["easy", "medium", "hard"];
    const [difficultyIndex, setDifficultIndex] = useState(1);

    return(
        <section>
            <h2 className="config-prompt">Select a Difficulty Level</h2>
            <input className="difficulty-slider" type="range" min={0} max={2} step={1} value={difficultyIndex} onChange={(e)=> setDifficultIndex(Number(e.target.value))}/>
            <div className="difficulty-labels">
                {difficulties.map( (difficulty) => <p>{difficulty}</p> )}
            </div>
        </section>
    );
}