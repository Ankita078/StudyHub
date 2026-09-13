import { useNavigate } from "react-router-dom";

function Hero() {

    const navigate = useNavigate();

    return (
        <section id="hero" className="hero">

            <div className="hero-content">

                <h1>WELCOME TO HOGWARTS</h1>

                <p>
                    Happiness can be found even in the darkest of times,
                    if one only remembers to turn on the light.
                </p>

                <div className="hero-buttons">

                    <button
                        type="button"
                        onClick={() => navigate("/join-room")}
                    >
                        Enter Hogwarts
                    </button>

                    <button
                        type="button"
                        onClick={() => navigate("/signup")}
                    >
                        Receive Your Letter
                    </button>

                </div>

            </div>

        </section>
    );
}

export default Hero;