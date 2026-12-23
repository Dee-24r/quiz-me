export default function Navbar({setActivePage}){
    return(
        <nav>
            <h1 className="logo">Quiz Me</h1>

            <ul className="navbar-list">
                <li>
                    <button className="reg-buttons quiz-button" onClick={() => setActivePage("Home")}>
                        New Quiz
                    </button>
                </li>

                <li> <button className="nav-buttons"> Stats </button></li>
                <li> <button className="nav-buttons"> Settings </button></li>
            </ul>

        </nav>
    );
}