import "./leaderboard.css";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import harryImg from "../assets/harryimg.jpg";
import hermioneImg from "../assets/hermioneimg.jpg";

import { getCurrentUser } from "../utils/userUtils";

function Leaderboard() {

    const navigate = useNavigate();

    const [users, setUsers] = useState([]);
    const [selectedHouse, setSelectedHouse] = useState("all");
    const [currentUser, setCurrentUser] = useState(null);

    useEffect(() => {

        const current = getCurrentUser();

        const savedUsers =
            JSON.parse(localStorage.getItem("studyhubUsers")) || [];

        setCurrentUser(current);
        setUsers(savedUsers);

    }, []);


    /* ================= USER PROFILE ================= */

    const getProfileImage = (user) => {

        if (user?.gender === "female") {
            return hermioneImg;
        }

        return harryImg;
    };


    /* ================= FILTER ================= */

    const filteredUsers =
        selectedHouse === "all"
            ? users
            : users.filter(
                (user) =>
                    user.house?.toLowerCase() ===
                    selectedHouse.toLowerCase()
            );


    /* ================= WIZARD RANKING ================= */

    // Individual study hours decide the wizard ranking
    const sortedUsers = [...filteredUsers].sort(
        (a, b) =>
            (b.studyHours || 0) -
            (a.studyHours || 0)
    );


    /* ================= HOUSE CHAMPIONSHIP ================= */

    const houseTotals = {
        gryffindor: 0,
        slytherin: 0,
        ravenclaw: 0,
        hufflepuff: 0
    };

    users.forEach((user) => {

        if (houseTotals[user.house] !== undefined) {

            houseTotals[user.house] +=
                user.points || 0;

        }

    });


    const sortedHouses =
        Object.entries(houseTotals).sort(
            (a, b) => b[1] - a[1]
        );


    const winningHouse =
        sortedHouses.length > 0
            ? sortedHouses[0]
            : ["gryffindor", 0];


    /* ================= HELPERS ================= */

    const getRankClass = (index) => {

        if (index === 0) return "rank-first";
        if (index === 1) return "rank-second";
        if (index === 2) return "rank-third";

        return "";

    };


    const getHouseName = (house) => {

        if (!house) return "Unknown";

        return (
            house.charAt(0).toUpperCase() +
            house.slice(1)
        );

    };


    const formatStudyHours = (hours) => {

        const value = Number(hours) || 0;

        if (value < 1) {

            const minutes =
                Math.round(value * 60);

            return `${minutes} min`;

        }

        const wholeHours =
            Math.floor(value);

        const minutes =
            Math.round((value - wholeHours) * 60);

        if (minutes === 0) {
            return `${wholeHours} hr`;
        }

        return `${wholeHours} hr ${minutes} min`;

    };


    return (

        <div className="leaderboard-page">


            {/* ================= NAVBAR ================= */}

            <nav className="leaderboard-navbar">

                <div
                    className="leaderboard-logo"
                    onClick={() => navigate("/")}
                >

                    <span>StudyHub</span>

                </div>


                <div className="leaderboard-nav-right">

                    <div className="leaderboard-user">

                        {currentUser?.name || "Wizard"}

                    </div>


                    <button
                        onClick={() => navigate("/")}
                        className="leaderboard-nav-btn"
                    >
                        Dashboard
                    </button>


                    <button
                        onClick={() => navigate(-1)}
                        className="leaderboard-nav-btn"
                    >
                        Back
                    </button>

                </div>

            </nav>



            {/* ================= HEADER ================= */}

            <section className="leaderboard-header">

                <p className="leaderboard-eyebrow">
                    STUDYHUB • WIZARDING COMMUNITY
                </p>

                <h1>
                    House Leaderboard
                </h1>

                <p>
                    See how students across Hogwarts are progressing.
                </p>

            </section>



            {/* ================= HOUSE CHAMPIONSHIP ================= */}

            <section className="house-championship">

                <div className="championship-heading">

                    <div>

                        <h2>
                            House Championship
                        </h2>

                        <p>
                            Current standings based on House Points.
                        </p>

                    </div>

                </div>


                <div className="winning-house">

                    <div className="winner-info">

                        <span>
                            CURRENT HOUSE CHAMPION
                        </span>

                        <h1>
                            {getHouseName(winningHouse[0])}
                        </h1>

                        <strong>
                            {winningHouse[1]} House Points
                        </strong>

                    </div>

                </div>


                <div className="house-score-grid">

                    {sortedHouses.map(
                        ([house, points]) => (

                            <div
                                className={
                                    `house-score-card ${house === winningHouse[0]
                                        ? "winning-house-card"
                                        : ""
                                    }`
                                }
                                key={house}
                            >

                                <div
                                    className={
                                        `house-score-mark house-mark-${house}`
                                    }
                                ></div>


                                <h3>
                                    {getHouseName(house)}
                                </h3>


                                <strong>
                                    {points} Points
                                </strong>


                                {house === winningHouse[0] && (

                                    <span className="champion-badge">
                                        Current Champion
                                    </span>

                                )}

                            </div>

                        )
                    )}

                </div>

            </section>



            {/* ================= FILTER ================= */}

            <div className="leaderboard-filter">

                <button
                    className={
                        selectedHouse === "all"
                            ? "house-filter active"
                            : "house-filter"
                    }
                    onClick={() =>
                        setSelectedHouse("all")
                    }
                >
                    All Houses
                </button>


                <button
                    className={
                        selectedHouse === "gryffindor"
                            ? "house-filter active gryffindor-filter"
                            : "house-filter"
                    }
                    onClick={() =>
                        setSelectedHouse("gryffindor")
                    }
                >
                    Gryffindor
                </button>


                <button
                    className={
                        selectedHouse === "slytherin"
                            ? "house-filter active slytherin-filter"
                            : "house-filter"
                    }
                    onClick={() =>
                        setSelectedHouse("slytherin")
                    }
                >
                    Slytherin
                </button>


                <button
                    className={
                        selectedHouse === "ravenclaw"
                            ? "house-filter active ravenclaw-filter"
                            : "house-filter"
                    }
                    onClick={() =>
                        setSelectedHouse("ravenclaw")
                    }
                >
                    Ravenclaw
                </button>


                <button
                    className={
                        selectedHouse === "hufflepuff"
                            ? "house-filter active hufflepuff-filter"
                            : "house-filter"
                    }
                    onClick={() =>
                        setSelectedHouse("hufflepuff")
                    }
                >
                    Hufflepuff
                </button>

            </div>



            {/* ================= TOP THREE ================= */}

            {sortedUsers.length > 0 && (

                <section className="top-three">

                    {sortedUsers
                        .slice(0, 3)
                        .map((user, index) => (

                            <div
                                className={
                                    `top-card ${getRankClass(index)}`
                                }
                                key={user.id}
                            >

                                <div className="top-rank">
                                    #{index + 1}
                                </div>


                                <img
                                    className="top-avatar"
                                    src={getProfileImage(user)}
                                    alt={`${user.name} profile`}
                                />


                                <h2>

                                    {user.name}

                                    {currentUser?.id === user.id && (

                                        <span className="you-badge">
                                            You
                                        </span>

                                    )}

                                </h2>


                                <p className="top-house">
                                    {getHouseName(user.house)}
                                </p>


                                <div className="top-points">

                                    {formatStudyHours(
                                        user.studyHours
                                    )}

                                </div>


                                <span className="points-label">
                                    Study Hours
                                </span>

                            </div>

                        ))}

                </section>

            )}



            {/* ================= LEADERBOARD ================= */}

            <section className="leaderboard-container">

                <div className="leaderboard-title-row">

                    <div>

                        <h2>
                            Wizard Rankings
                        </h2>

                        <p>
                            Ranked by individual study time
                        </p>

                    </div>


                    <span>
                        {sortedUsers.length} Wizards
                    </span>

                </div>



                {sortedUsers.length === 0 ? (

                    <div className="leaderboard-empty">

                        <h3>
                            No Wizards Yet
                        </h3>

                        <p>
                            Start studying and your progress will appear here.
                        </p>

                    </div>

                ) : (

                    <div className="leaderboard-list">

                        {sortedUsers.map(
                            (user, index) => {

                                const isCurrentUser =
                                    currentUser?.id === user.id;

                                return (

                                    <div
                                        className={
                                            `leaderboard-row ${isCurrentUser
                                                ? "current-user-row"
                                                : ""
                                            }`
                                        }
                                        key={user.id}
                                    >


                                        {/* RANK */}

                                        <div className="rank-number">

                                            {index + 1}

                                        </div>



                                        {/* WIZARD */}

                                        <div className="wizard-info">

                                            <img
                                                className="leaderboard-avatar"
                                                src={getProfileImage(user)}
                                                alt={`${user.name} profile`}
                                            />


                                            <div>

                                                <strong>
                                                    {user.name}
                                                </strong>


                                                {isCurrentUser && (

                                                    <span className="you-text">
                                                        You
                                                    </span>

                                                )}

                                            </div>

                                        </div>



                                        {/* HOUSE */}

                                        <div
                                            className={
                                                `wizard-house house-${user.house}`
                                            }
                                        >
                                            {getHouseName(user.house)}
                                        </div>



                                        {/* STUDY HOURS */}

                                        <div className="wizard-study-hours">

                                            {formatStudyHours(
                                                user.studyHours
                                            )}

                                        </div>



                                        {/* POINTS */}

                                        <div className="wizard-points">

                                            {user.points || 0}

                                            <span>
                                                Points
                                            </span>

                                        </div>

                                    </div>

                                );

                            }
                        )}

                    </div>

                )}

            </section>



            {/* ================= FOOTER ================= */}

            <footer className="leaderboard-footer">

                StudyHub • Focus Together • Grow Together

            </footer>


        </div>

    );

}

export default Leaderboard;