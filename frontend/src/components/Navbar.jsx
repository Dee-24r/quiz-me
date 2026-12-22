export default function Navbar(activePage){
    return(
        <nav>
            <h1 className="logo">Quiz Me</h1>

            <ul className="navbar-list">
                <li className="navbar-links">Take Quiz</li>
                <li className="navbar-links">See Stats</li>
                <li className="navbar-links">Settings</li>
            </ul>

        </nav>
    );
}