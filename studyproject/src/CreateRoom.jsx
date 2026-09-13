
import "./createRoom.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser } from "./utils/userUtils";

function CreateRoom() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        roomName: "",
        subject: "",
        description: "",
        maxMembers: 6,
        roomType: "open",
        pomodoroDuration: 25
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();



        setError("");

        const currentUser = getCurrentUser();

        // Check login
        if (!currentUser) {
            setError("Please sign in before creating a room.");
            return;
        }

        // Basic validation
        if (!formData.roomName.trim()) {
            setError("Please give your room a name.");
            return;
        }

        if (!formData.subject.trim()) {
            setError("Please enter the study subject.");
            return;
        }

        if (!formData.description.trim()) {
            setError("Please describe your study room.");
            return;
        }

        // Get existing rooms
        const existingRooms =
            JSON.parse(
                localStorage.getItem("studyhubRooms")
            ) || [];

        // Create new room
        const newRoom = {
            id: Date.now().toString(),

            roomName: formData.roomName.trim(),

            subject: formData.subject.trim(),

            description: formData.description.trim(),

            maxMembers: Number(formData.maxMembers),

            roomType: formData.roomType,

            pomodoroDuration:
                Number(formData.pomodoroDuration),

            host: currentUser.name,

            hostId: currentUser.id,

            members: [
                {
                    id: currentUser.id,
                    name: currentUser.name,
                    isHost: true
                }
            ]
        };

        // Add room
        existingRooms.push(newRoom);

        // Save all rooms
        localStorage.setItem(
            "studyhubRooms",
            JSON.stringify(existingRooms)
        );

        // Save currently selected room
        localStorage.setItem(
            "studyhubCurrentRoom",
            JSON.stringify(newRoom)
        );

        // Open Common Room
        navigate("/common-room");
    };

    return (
        <div className="study-room-page">


            {/* Navbar */}
            <nav className="study-navbar">

                <div className="study-logo">
                    ⚡ StudyHub
                </div>

                <div className="study-nav-links">

                    <button
                        onClick={() => navigate("/")}
                    >
                        Dashboard
                    </button>

                    <button
                        onClick={() => navigate("/common-room")}
                    >
                        Common Room
                    </button>

                </div>

            </nav>

            {/* Main */}
            <main className="create-room-container">

                <div className="create-room-card">

                    <p className="room-label">
                        🪄 WIZARDING STUDY CHAMBER
                    </p>

                    <h1>
                        Create a Common Room
                    </h1>

                    <p className="room-subtitle">
                        Gather fellow wizards and study
                        together in your own magical chamber.
                    </p>

                    {error && (
                        <div className="room-error">
                            {error}
                        </div>
                    )}

                    <form
                        className="create-room-form"
                        onSubmit={handleSubmit}
                    >

                        {/* Room Name */}
                        <div className="room-field">

                            <label>
                                Room Name
                            </label>

                            <input
                                type="text"
                                name="roomName"
                                value={formData.roomName}
                                onChange={handleChange}
                                placeholder="e.g. Java Full Stack"
                            />

                        </div>

                        {/* Subject */}
                        <div className="room-field">

                            <label>
                                Subject
                            </label>

                            <input
                                type="text"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                placeholder="e.g. Java, DSA, React"
                            />

                        </div>

                        {/* Description */}
                        <div className="room-field">

                            <label>
                                Description
                            </label>

                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="What will you study in this room?"
                                rows="4"
                            />

                        </div>

                        {/* Max Members */}
                        <div className="room-field">

                            <label>
                                Maximum Members
                            </label>

                            <select
                                name="maxMembers"
                                value={formData.maxMembers}
                                onChange={handleChange}
                            >
                                <option value="2">
                                    2 Members
                                </option>

                                <option value="4">
                                    4 Members
                                </option>

                                <option value="6">
                                    6 Members
                                </option>

                                <option value="8">
                                    8 Members
                                </option>

                                <option value="10">
                                    10 Members
                                </option>
                            </select>

                        </div>

                        {/* Room Type */}
                        <div className="room-field">

                            <label>
                                Room Type
                            </label>

                            <select
                                name="roomType"
                                value={formData.roomType}
                                onChange={handleChange}
                            >

                                <option value="open">
                                    Open Room
                                </option>

                                <option value="private">
                                    Private Room
                                </option>

                            </select>

                        </div>

                        {/* Pomodoro */}
                        <div className="room-field">

                            <label>
                                Pomodoro Duration
                            </label>

                            <select
                                name="pomodoroDuration"
                                value={formData.pomodoroDuration}
                                onChange={handleChange}
                            >

                                <option value="25">
                                    25 Minutes
                                </option>

                                <option value="30">
                                    30 Minutes
                                </option>

                                <option value="45">
                                    45 Minutes
                                </option>

                                <option value="50">
                                    50 Minutes
                                </option>

                            </select>

                        </div>

                        <button
                            type="button"
                            className="create-room-btn"
                            onClick={handleSubmit}
                        >
                            🪄 Create Common Room
                        </button>




                    </form>

                </div>

            </main>

            {/* Footer */}
            <footer className="study-footer">

                <p>
                    ⚡ StudyHub — Where Wizards Study Together
                </p>

            </footer>

        </div>
    );
}

export default CreateRoom;