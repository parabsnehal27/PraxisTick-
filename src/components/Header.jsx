import "../styles/Header.css";
function Header(){

    return(
        <div>
            <header className="header">
                <div className="brand">
                    <div className="brand-text">
                        
                    <h1>PraxisTick</h1>
                    <p>Track, Learn, Grow</p>
                    </div>
                </div>
                <nav className="nav-links">
                    <a href="#dashboard">Dashboard</a>
                    <a  href="#skill">My Skills</a>
                    <a href="#timer"> Study Timer</a>
                </nav>
            </header>
        </div>
    )
}

export default Header;