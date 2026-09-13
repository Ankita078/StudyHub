import "../ravenclaw.css";
import "../gryffindor.css";
import "../slytherin.css";
import "../hufflepuff.css";

import harryImg from "../assets/harryimg.jpg";
import hermioneImg from "../assets/hermioneimg.jpg";

import privateroom from "../assets/privateroom.png";
import commonroom from "../assets/commonroom.png";

import houseData from "./data/houseData";
import { useParams, useNavigate } from "react-router-dom";

import {
    getCurrentUser,
    getCurrentUserStudyHours,
    getHouseStudyHours
} from "../utils/userUtils";


function HousePage() {

    const { houseName } = useParams();

    const navigate = useNavigate();

    const house = houseData[houseName];

    const user = getCurrentUser();

    const profileImage =
        user?.gender === "female"
            ? hermioneImg
            : harryImg;

    const userStudyHours = getCurrentUserStudyHours();

    const houseStudyHours = getHouseStudyHours(houseName);


    // Count users currently registered in this house
    const users =
        JSON.parse(
            localStorage.getItem("studyhubUsers")
        ) || [];

    const houseMembers = users.filter(
        (member) =>
            member.house?.toLowerCase() ===
            houseName?.toLowerCase()
    );

    const wizardsOnline = houseMembers.length;


    const formatStudyTime = (hours) => {

        const totalSeconds =
            Math.round(hours * 3600);

        const hoursPart =
            Math.floor(totalSeconds / 3600);

        const minutesPart =
            Math.floor(
                (totalSeconds % 3600) / 60
            );

        const secondsPart =
            totalSeconds % 60;


        if (hoursPart > 0) {

            return `${hoursPart} hr ${minutesPart} min`;

        }


        if (minutesPart > 0) {

            return `${minutesPart} min ${secondsPart} sec`;

        }


        return `${secondsPart} sec`;
    };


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
                        <a
                            href="#"
                            onClick={(e) => {
                                e.preventDefault();
                                navigate("/leaderboard");
                            }}
                        >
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
                        src={profileImage}
                        alt="Profile"
                    />

                    <span>
                        {user?.name || "Young Wizard"}
                    </span>

                </div>

            </nav>



            {/* ================= HERO ================= */}

            <section
                className="hero"
                style={{
                    backgroundImage:
                        `url(${house.heroImage})`
                }}
            >

                <div className="hero-overlay"></div>


                <div className="hero-content">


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
                            {user
                                ? user.name
                                : "Young Wizard"}
                        </h2>

                        <div className="stats">

                            {/* HOUSE */}

                            <div className="stat">

                                <h4>
                                    House
                                </h4>

                                <p>
                                    {house.name}
                                </p>

                            </div>


                            {/* HOUSE POINTS */}

                            <div className="stat">

                                <h4>
                                    House Points
                                </h4>

                                <p>
                                    {user?.points || 0}
                                </p>

                            </div>


                            {/* WIZARDS ONLINE */}

                            <div className="stat">

                                <h4>
                                    Wizards Online
                                </h4>

                                <p>
                                    {wizardsOnline}
                                </p>

                            </div>


                            {/* HOUSE STUDY HOURS */}

                            <div className="stat">

                                <h4>
                                    House Study Hours
                                </h4>

                                <p>
                                    {formatStudyTime(houseStudyHours)}
                                </p>

                            </div>

                        </div>
                    </div>



                    <div className="profile-right">

                        <img
                            src={profileImage}
                            alt="Wizard Profile"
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
                                    src={privateroom}
                                    alt="private study room"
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


                        <button
                            onClick={() =>
                                navigate("/private-room")
                            }
                        >
                            Enter Chamber
                        </button>

                    </div>



                    {/* OPEN COMMON ROOM */}

                    <div className="journey-card">

                        <div className="card-top">

                            <div className="card-icon">

                                <img
                                    src={commonroom}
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


                        <button
                            onClick={() =>
                                navigate("/create-room")
                            }
                        >
                            Create Room
                        </button>

                    </div>



                    {/* JOIN COMMON ROOM */}

                    <div className="journey-card">

                        <div className="card-top">

                            <div className="card-icon">

                                <img
                                    src={commonroom}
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


                        <button
                            onClick={() =>
                                navigate("/join-room")
                            }
                        >
                            View Rooms
                        </button>

                    </div>


                </div>

            </section>



            {/* ================= STUDY HUB ACTIONS ================= */}

            <section className="house-actions">

                <div className="house-actions-heading">

                    <h2>
                        Choose Your Journey
                    </h2>

                    <p>
                        Explore, learn and grow — all in one place.
                    </p>

                </div>


                <div className="house-actions-grid">


                    {/* RESOURCES */}

                    <div className="house-action-card">

                        <div className="house-action-icon">
                            📖
                        </div>


                        <h3>
                            Resources
                        </h3>


                        <p>
                            Access and share notes, PDFs, links and
                            other useful study material with the community.
                        </p>


                        <button
                            onClick={() =>
                                navigate("/resources")
                            }
                        >
                            Explore Resources
                        </button>

                    </div>



                    {/* ASSIGNMENTS */}

                    <div className="house-action-card">

                        <div className="house-action-icon">
                            📝
                        </div>


                        <h3>
                            Assignments
                        </h3>


                        <p>
                            Host new assignments or upload submissions
                            for assignments shared by other students.
                        </p>


                        <div className="assignment-buttons">

                            <button
                                onClick={() =>
                                    navigate("/host-assignments")
                                }
                            >
                                Host Assignment
                            </button>


                            <button
                                className="secondary-action-btn"
                                onClick={() =>
                                    navigate("/assignments")
                                }
                            >
                                View & Upload
                            </button>

                        </div>

                    </div>



                    {/* TASKS */}

                    <div className="house-action-card">

                        <div className="house-action-icon">
                            ✅
                        </div>


                        <h3>
                            Tasks
                        </h3>


                        <p>
                            Plan your study tasks, set goals and
                            stay consistent with your daily progress.
                        </p>


                        <button
                            onClick={() =>
                                navigate("/tasks")
                            }
                        >
                            Manage Tasks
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