function Navbar() {
    return (
        <header>
            <nav className="navbar">

                <div className="logo">
                    <h2>StudyHub</h2>
                </div>

                <ul className="nav-links">

                    <li>
                        <a href="#hero">Great Hall</a>
                    </li>

                    <li>
                        <a href="#wizard">Wizard Profile</a>
                    </li>

                    <li>
                        <a href="#explore">Explore</a>
                    </li>

                    <li>
                        <a href="#reviews">Reviews</a>
                    </li>

                </ul>

                <div className="nav-buttons">

                    <a href="#">Login</a>

                    <a href="#">Sign Up</a>

                </div>

            </nav>
        </header>
    );
}

export default Navbar;