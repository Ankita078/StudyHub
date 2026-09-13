import { useNavigate } from "react-router-dom";
import "./features.css";
import { getCurrentUser } from "../utils/userUtils";

function Features() {

    const navigate = useNavigate();

    const currentUser = getCurrentUser();

    return (
        <section className="features-section">

            <div className="features-container">

                <div className="features-heading">

                    <h2>Features</h2>

                    <p>
                        Everything you need for your magical study journey.
                    </p>

                </div>


                <div className="feature-grid">

                    {/* STUDY ROOMS */}

                    <button
                        className="feature-card"
                        onClick={() => {

                            if (currentUser?.house) {
                                navigate(`/${currentUser.house}`);
                            }

                        }}
                    >
                        <span className="feature-icon">

                        </span>

                        <h3>Study Rooms</h3>

                        <p>
                            Study with students from your house.
                        </p>

                    </button>


                    {/* RESOURCES */}

                    <button
                        className="feature-card"
                        onClick={() => navigate("/resources")}
                    >
                        <span className="feature-icon">

                        </span>

                        <h3>Resources</h3>

                        <p>
                            Find and share useful study material.
                        </p>

                    </button>


                    {/* LEADERBOARD */}

                    <button
                        className="feature-card"
                        onClick={() => navigate("/leaderboard")}
                    >
                        <span className="feature-icon">

                        </span>

                        <h3>Leaderboard</h3>

                        <p>
                            Earn points and compete with others.
                        </p>

                    </button>


                    {/* ASSIGNMENTS */}

                    <div className="feature-card">

                        <span className="feature-icon">

                        </span>

                        <h3>Assignments</h3>

                        <p>
                            Manage and submit your assignments.
                        </p>

                        <div className="assignment-buttons">

                            <button
                                onClick={() => navigate("/host-assignments")}
                            >
                                Host Assignment
                            </button>

                            <button
                                onClick={() => navigate("/assignments")}
                            >
                                View & Upload
                            </button>

                        </div>

                    </div>


                    {/* CALENDAR */}

                    <button
                        className="feature-card"
                        onClick={() => navigate("/calendar")}
                    >
                        <span className="feature-icon">

                        </span>

                        <h3>Calendar</h3>

                        <p>
                            Keep track of your study schedule.
                        </p>

                    </button>

                </div>

            </div>

        </section>
    );
}

export default Features;