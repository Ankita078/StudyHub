import { useNavigate } from "react-router-dom";
import {
    getCurrentUser,
    logoutUser
} from "../utils/userUtils";

function Navbar() {

    const navigate = useNavigate();
    const user = getCurrentUser();

    const handleLogout = () => {

        logoutUser();

        navigate("/");
    };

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

                    {user ? (
                        <>
                            <span className="nav-user">
                                {user.name}
                            </span>

                            <button
                                className="nav-logout"
                                onClick={handleLogout}
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <a
                                href="/StudyHub/login"
                                onClick={(e) => {
                                    e.preventDefault();
                                    navigate("/login");
                                }}
                            >
                                Login
                            </a>

                            <a
                                href="/StudyHub/signup"
                                onClick={(e) => {
                                    e.preventDefault();
                                    navigate("/signup");
                                }}
                            >
                                Sign Up
                            </a>
                        </>
                    )}

                </div>

            </nav>
        </header>
    );
}

export default Navbar;