export default function Home(){
    return(
        <section className="home">
            <h2 className="mode-text">
                Pick a game mode!
            </h2>

            <div className="mode-options">
                <button>Practice Mode</button>
                <button>Jeopardy Mode</button>
                <button>Timed Mode</button>
                <button>Endless Mode</button>
            </div>
        </section>
    );
}