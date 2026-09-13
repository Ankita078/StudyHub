import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./settings.css";

function Settings() {
    const navigate = useNavigate();

    const currentUser = JSON.parse(
        localStorage.getItem("studyhubCurrentUser")
    );

    const [notifications, setNotifications] = useState(true);
    const [sound, setSound] = useState(true);

    const [darkMode, setDarkMode] = useState(true);

    const handleLogout = () => {
        localStorage.removeItem("studyhubCurrentUser");
        navigate("/login");
    };

    const saveSettings = () => {
        alert("Settings saved successfully.");
    };

    return (
        <div className="settings-page">

            {/* HEADER */}

            <div className="settings-header">

                <div>
                    <p className="settings-eyebrow">
                        STUDYHUB
                    </p>

                    <h1>Settings</h1>

                    <p>
                        Manage your profile, preferences and study
                        experience.
                    </p>
                </div>

            </div>

            <div className="settings-container">

                {/* PROFILE */}

                <section className="settings-section">

                    <div className="settings-section-heading">
                        <h2>Profile</h2>

                        <span>
                            Your StudyHub identity
                        </span>
                    </div>

                    <div className="profile-settings">

                        <div className="profile-avatar">
                            {currentUser?.name
                                ? currentUser.name.charAt(0).toUpperCase()
                                : "W"}
                        </div>

                        <div className="profile-details">

                            <div className="setting-field">

                                <label>Name</label>

                                <div className="setting-value">
                                    {currentUser?.name || "Wizard"}
                                </div>

                            </div>

                            <div className="setting-field">

                                <label>Email</label>

                                <div className="setting-value">
                                    {currentUser?.email || "Not available"}
                                </div>

                            </div>

                            <div className="setting-field">

                                <label>House</label>

                                <div className="setting-value house-value">
                                    {currentUser?.house
                                        ? currentUser.house.charAt(0).toUpperCase() +
                                        currentUser.house.slice(1)
                                        : "Not assigned"}
                                </div>

                            </div>

                        </div>

                    </div>

                </section>

                {/* APPEARANCE */}

                <section className="settings-section">

                    <div className="settings-section-heading">

                        <h2>Appearance</h2>

                        <span>
                            Customize your StudyHub experience
                        </span>

                    </div>

                    <div className="setting-option">

                        <div>
                            <h3>Dark Theme</h3>

                            <p>
                                Keep the study chamber dark and easy on
                                the eyes.
                            </p>
                        </div>

                        <button
                            className={`toggle ${darkMode ? "enabled" : ""
                                }`}
                            onClick={() =>
                                setDarkMode(!darkMode)
                            }
                        >
                            <span></span>
                        </button>

                    </div>

                </section>

                {/* NOTIFICATIONS */}

                <section className="settings-section">

                    <div className="settings-section-heading">

                        <h2>Notifications</h2>

                        <span>
                            Control your StudyHub alerts
                        </span>

                    </div>

                    <div className="setting-option">

                        <div>
                            <h3>Study Reminders</h3>

                            <p>
                                Receive reminders about quests and
                                assignments.
                            </p>
                        </div>

                        <button
                            className={`toggle ${notifications ? "enabled" : ""
                                }`}
                            onClick={() =>
                                setNotifications(!notifications)
                            }
                        >
                            <span></span>
                        </button>

                    </div>

                    <div className="setting-divider"></div>

                    <div className="setting-option">

                        <div>
                            <h3>Sound Effects</h3>

                            <p>
                                Enable StudyHub interface sounds.
                            </p>
                        </div>

                        <button
                            className={`toggle ${sound ? "enabled" : ""
                                }`}
                            onClick={() =>
                                setSound(!sound)
                            }
                        >
                            <span></span>
                        </button>

                    </div>

                </section>

                {/* ACCOUNT */}

                <section className="settings-section">

                    <div className="settings-section-heading">

                        <h2>Account</h2>

                        <span>
                            Manage your StudyHub account
                        </span>

                    </div>

                    <div className="account-actions">

                        <button
                            className="account-btn"
                            onClick={saveSettings}
                        >
                            Save Preferences
                        </button>

                        <button
                            className="logout-btn"
                            onClick={handleLogout}
                        >
                            Log Out
                        </button>

                    </div>

                </section>

            </div>

        </div>
    );
}

export default Settings;