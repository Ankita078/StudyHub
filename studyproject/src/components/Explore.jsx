import { useNavigate } from "react-router-dom";

import studyRoomImg from "../assets/studyRoomImg.jpg";
import dailyQuest from "../assets/dailyQuest.png";
import houseCupHogwarts from "../assets/houseCupHogwarts.png";


function Explore() {
    const navigate = useNavigate();

    return (
        <section id="explore" className="explore">

            <div className="section-heading">
                <h2>Explore Hogwarts</h2>

                <p>
                    Choose your next destination.
                </p>
            </div>


            <div className="explore-grid">

                {/* Common Room */}

                <div className="card">

                    <img
                        src={studyRoomImg}
                        className="imageforexplore"
                        alt="Study Room"
                    />

                    <div className="card-content">

                        <h3>Common Room</h3>

                        <p>
                            Join your house and study together.
                        </p>

                        <button
                            type="button"
                            onClick={() => navigate("/join-room")}
                        >
                            Enter
                        </button>

                    </div>

                </div>


                {/* Daily Quests */}

                <div className="card">

                    <img
                        src={dailyQuest}
                        className="imageforexplore"
                        alt="Books"
                    />

                    <div className="card-content">

                        <h3>Daily Quests</h3>

                        <p>
                            Complete magical study challenges.
                        </p>

                        <button
                            type="button"
                            onClick={() => navigate("/tasks")}
                        >
                            Begin Quest
                        </button>

                    </div>

                </div>


                {/* House Cup */}

                <div className="card">

                    <img
                        src={houseCupHogwarts}
                        className="imageforexplore"
                        alt="House Cup"
                    />

                    <div className="card-content">

                        <h3>House Cup</h3>

                        <p>
                            Compete and earn house points.
                        </p>

                        <button
                            type="button"
                            onClick={() => navigate("/leaderboard")}
                        >
                            View
                        </button>

                    </div>

                </div>

            </div>

        </section>
    );
}

export default Explore;

