import "./profile.css";
import dobbyHi from "../assets/dobbyHi.png";
import harryImg from "../assets/harryimg.jpg";
import hermioneImg from "../assets/hermioneimg.jpg";
import { getCurrentUser } from "../utils/userUtils";

function WizardChamber() {

    const user = getCurrentUser();

    const currentYear = new Date().getFullYear();

    const wizardYear = user?.createdAt
        ? currentYear - user.createdAt + 1
        : 1;

    const profileImage =
        user?.gender === "female"
            ? hermioneImg
            : harryImg;

    return (
        <section className="wizard-profile-section">

            <div id="wizard" className="wizard-profile-container">

                <div className="wizard-profile-heading">

                    <h2>Wizard's Chamber</h2>

                    <p>Every great wizard has a story.</p>

                </div>

                <div className="wizard-profile-content">

                    <div className="wizard-profile-card">

                        <div className="wizard-avatar">

                            <img
                                src={profileImage}
                                alt="Wizard Profile"
                            />

                        </div>

                        <div className="wizard-profile-info">

                            <h3>
                                {user?.name || "Guest Wizard"}
                            </h3>

                            <p>
                                House : {user?.house || "Not Assigned"}
                            </p>

                            <p>
                                Year : {wizardYear} Year Wizard
                            </p>

                            <p>
                                House Points : {user?.points || 0}
                            </p>

                        </div>

                    </div>

                    <div className="wizard-dobby">

                        <img
                            src={dobbyHi}
                            alt="Dobby"
                        />

                    </div>

                </div>

            </div>

        </section>
    );
}

export default WizardChamber;