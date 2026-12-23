const modes = ["Practice", "Jeopardy", "Timed", "Endless"]

export default function Home({setActivePage}){
    return(
        <section className="home">
            <h2 className="mode-text">
                Pick a game mode!
            </h2>

            <div className="mode-options">
                
                {modes.map( (mode, index) => (<button className="reg-buttons" onClick={ () => setActivePage(mode)} key={index}> {mode} Mode </button> ) )}

            </div>
        </section>
    );
}