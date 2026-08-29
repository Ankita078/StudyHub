
import "../ravenclaw.css";
import "../gryffindor.css";
import houseData from "./data/houseData";
import { useParams, useNavigate } from "react-router-dom";

function HousePage() {

    const { houseName } = useParams();

    const navigate = useNavigate();

    const house = houseData[houseName];

    return (
        <div className={`house-page ${house.theme}`}>

            {/* ================= NAVBAR ================= */}

            <nav className="navbar">

                <div className="logo">
                    <h2>StudyHub</h2>
                </div>

                <ul className="nav-links">

                    <li>
                        <a
                            href="#"
                            onClick={(e) => {
                                e.preventDefault();
                                navigate("/");
                            }}
                        >
                            Dashboard
                        </a>
                    </li>

                    <li>
                        <a href="#">
                            Leaderboard
                        </a>
                    </li>

                    <li>
                        <a href="#">
                            Settings
                        </a>
                    </li>

                </ul>

                <div className="profile">

                    <img
                        src="/avatar.jpg"
                        alt="Profile"
                    />

                    <span>Ankita</span>

                </div>

            </nav>


            {/* ================= HERO ================= */}

            <section
                className="hero"
                style={{
                    backgroundImage: `url(${house.heroImage})`
                }}
            >

                <div className="hero-overlay"></div>

                <div className="hero-content">

                    <img
                        src={house.logo}
                        className="house-logo"
                        alt={house.name}
                    />

                    <h1>
                        {house.name} Common Room
                    </h1>

                    <p>
                        {house.quote}
                    </p>

                </div>

            </section>


            {/* ================= PROFILE ================= */}

            <section className="profile-section">

                <div className="profile-card">

                    <div className="profile-left">

                        <h2>
                            Welcome Back, Ankita
                        </h2>

                        <div className="stats">

                            <div className="stat">

                                <h4>
                                    House
                                </h4>

                                <p>
                                    {house.name}
                                </p>

                            </div>


                            <div className="stat">

                                <h4>
                                    House Points
                                </h4>

                                <p>
                                    1250
                                </p>

                            </div>


                            <div className="stat">

                                <h4>
                                    Wizards Online
                                </h4>

                                <p>
                                    18
                                </p>

                            </div>

                        </div>

                    </div>


                    <div className="profile-right">

                        <img
                            src={house.profileImage}
                            alt={`${house.name} Common Room`}
                        />

                    </div>

                </div>

            </section>


            {/* ================= JOURNEY ================= */}

            <section className="journey">

                <h2>
                    Choose Your Journey
                </h2>

                <div className="journey-grid">


                    {/* STUDY CHAMBER */}

                    <div className="journey-card">

                        <div className="card-top">

                            <div className="card-icon">

                                <img
                                    src="/gryffindorstudychamber.png"
                                    alt="Study"
                                />

                            </div>


                            <div className="card-content">

                                <h3>
                                    Private Study Chamber
                                </h3>

                                <p>
                                    Study peacefully without distractions.
                                </p>

                            </div>

                        </div>


                        <button>
                            Enter Chamber
                        </button>

                    </div>


                    {/* OPEN COMMON ROOM */}

                    <div className="journey-card">

                        <div className="card-top">

                            <div className="card-icon">

                                <img
                                    src="/commonroomlogo.png"
                                    alt="Common Room"
                                />

                            </div>


                            <div className="card-content">

                                <h3>
                                    Open Common Room
                                </h3>

                                <p>
                                    Host a magical study session.
                                </p>

                            </div>

                        </div>


                        <button>
                            Create Room
                        </button>

                    </div>


                    {/* JOIN COMMON ROOM */}

                    <div className="journey-card">

                        <div className="card-top">

                            <div className="card-icon">

                                <img
                                    src="/joincommonroom.png"
                                    alt="Join Room"
                                />

                            </div>


                            <div className="card-content">

                                <h3>
                                    Join Common Room
                                </h3>

                                <p>
                                    Join an active study session.
                                </p>

                            </div>

                        </div>


                        <button>
                            View Rooms
                        </button>

                    </div>

                </div>

            </section>


            {/* ================= ACTIVE ROOMS ================= */}

            <section className="rooms">

                <h2>
                    Active Common Rooms
                </h2>

                <div className="rooms-grid">


                    {/* ROOM 1 */}

                    <div className="room-card">

                        <h3>
                            Java Full Stack
                        </h3>

                        <p>
                            <strong>
                                Host:
                            </strong>{" "}
                            Ankita
                        </p>

                        <p>
                            <strong>
                                Members:
                            </strong>{" "}
                            3 / 6
                        </p>

                        <p>
                            <strong>
                                Pomodoro:
                            </strong>{" "}
                            18:24
                        </p>

                        <button>
                            Join Room
                        </button>

                    </div>


                    {/* ROOM 2 */}

                    <div className="room-card">

                        <h3>
                            React Revision
                        </h3>

                        <p>
                            <strong>
                                Host:
                            </strong>{" "}
                            Rahul
                        </p>

                        <p>
                            <strong>
                                Members:
                            </strong>{" "}
                            5 / 8
                        </p>

                        <p>
                            <strong>
                                Pomodoro:
                            </strong>{" "}
                            09:48
                        </p>

                        <button>
                            Join Room
                        </button>

                    </div>


                    {/* ROOM 3 */}

                    <div className="room-card">

                        <h3>
                            DSA Practice
                        </h3>

                        <p>
                            <strong>
                                Host:
                            </strong>{" "}
                            Luna
                        </p>

                        <p>
                            <strong>
                                Members:
                            </strong>{" "}
                            2 / 5
                        </p>

                        <p>
                            <strong>
                                Pomodoro:
                            </strong>{" "}
                            22:10
                        </p>

                        <button>
                            Join Room
                        </button>

                    </div>

                </div>

            </section>


            {/* ================= FOOTER ================= */}

            <footer>

                <div className="footer-logo">

                    <h2>
                        ⚡ StudyHub
                    </h2>

                    <p>
                        Mischief Managed.
                    </p>

                </div>


                <div className="footer-links">

                    <a href="#">
                        About
                    </a>

                    <a href="#">
                        Privacy
                    </a>

                    <a href="#">
                        Terms
                    </a>

                    <a href="#">
                        Help
                    </a>

                </div>


                <p className="copyright">
                    © 2026 StudyHub. All Rights Reserved.
                </p>

            </footer>

        </div>
    );
}

export default HousePage;