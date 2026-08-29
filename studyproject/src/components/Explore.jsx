import { useNavigate } from "react-router-dom";
function Explore() {
    const navigate = useNavigate();
    return (
        <section id="explore" className="explore">

            <div className="section-heading">

                <h2>Explore Hogwarts</h2>

                <p>Choose your next destination.</p>

            </div>


            <div className="explore-grid">

                {/* Card 1 */}

                <div className="card">

                    <img
                        src="image/study room.jpg"
                        className="imageforexplore"
                        alt="Study Room"
                    />

                    <div className="card-content">

                        <h3>Common Room</h3>

                        <p>
                            Join your house and study together.
                        </p>
                        <button
                            onClick={() => navigate("/ravenclaw")}
                            type="button"
                        >
                            Enter
                        </button>


                    </div>

                </div>


                {/* Card 2 */}

                <div className="card">

                    <img
                        src="image/book.jpg"
                        className="imageforexplore"
                        alt="Book"
                    />

                    <div className="card-content">

                        <h3>Daily Quests</h3>

                        <p>
                            Complete magical study challenges.
                        </p>

                        <button>Start</button>

                    </div>

                </div>


                {/* Card 3 */}

                <div className="card">

                    <img
                        src="image/housecup.jpg"
                        className="imageforexplore"
                        alt="House Cup"
                    />

                    <div className="card-content">

                        <h3>House Cup</h3>

                        <p>
                            Compete and earn house points.
                        </p>

                        <button>View</button>

                    </div>

                </div>

            </div>

        </section>
    );
}

export default Explore;