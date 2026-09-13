
import "./joinRoom.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser } from "./utils/userUtils";

function JoinRoom() {
    const navigate = useNavigate();

    const [rooms, setRooms] = useState([]);
    const [search, setSearch] = useState("");
    const [subjectFilter, setSubjectFilter] = useState("all");
    const [roomFilter, setRoomFilter] = useState("all");
    const [error, setError] = useState("");

    // Load rooms
    useEffect(() => {
        const savedRooms =
            JSON.parse(
                localStorage.getItem("studyhubRooms")
            ) || [];

        setRooms(savedRooms);
    }, []);

    // Join room
    const handleJoinRoom = (room) => {
        setError("");

        const currentUser = getCurrentUser();

        if (!currentUser) {
            setError("Please sign in before joining a room.");
            return;
        }

        // Check if already joined
        const alreadyJoined = room.members.some(
            (member) => member.id === currentUser.id
        );

        if (alreadyJoined) {
            localStorage.setItem(
                "studyhubCurrentRoom",
                JSON.stringify(room)
            );

            navigate("/common-room");
            return;
        }

        // Check capacity
        if (room.members.length >= room.maxMembers) {
            setError(
                `"${room.roomName}" is already full.`
            );
            return;
        }

        // Add current user
        const updatedRoom = {
            ...room,

            members: [
                ...room.members,
                {
                    id: currentUser.id,
                    name: currentUser.name,
                    isHost: false
                }
            ]
        };

        // Update all rooms
        const updatedRooms = rooms.map((existingRoom) => {
            if (existingRoom.id === room.id) {
                return updatedRoom;
            }

            return existingRoom;
        });

        setRooms(updatedRooms);

        // Save rooms
        localStorage.setItem(
            "studyhubRooms",
            JSON.stringify(updatedRooms)
        );

        // Save selected room
        localStorage.setItem(
            "studyhubCurrentRoom",
            JSON.stringify(updatedRoom)
        );

        // Open Common Room
        navigate("/common-room");
    };


    // Filter rooms
    const filteredRooms = rooms.filter((room) => {

        const searchMatch =
            room.roomName
                .toLowerCase()
                .includes(search.toLowerCase()) ||
            room.subject
                .toLowerCase()
                .includes(search.toLowerCase());

        const subjectMatch =
            subjectFilter === "all" ||
            room.subject.toLowerCase() ===
            subjectFilter.toLowerCase();

        const roomTypeMatch =
            roomFilter === "all" ||
            room.roomType === roomFilter;

        return (
            searchMatch &&
            subjectMatch &&
            roomTypeMatch
        );
    });


    // Get subjects
    const subjects = [
        ...new Set(
            rooms.map((room) => room.subject)
        )
    ];


    return (
        <div className="study-room-page">

            {/* ================= NAVBAR ================= */}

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
                        onClick={() => navigate("/create-room")}
                    >
                        Create Room
                    </button>

                </div>

            </nav>


            {/* ================= HEADER ================= */}

            <header className="create-header">

                <p className="room-label">
                    🪄 WIZARDING STUDY CHAMBERS
                </p>

                <h1>
                    Join a Common Room
                </h1>

                <p>
                    Find fellow wizards and study together
                    in an active magical chamber.
                </p>

            </header>


            {/* ================= ERROR ================= */}

            {error && (
                <div className="room-error join-error">
                    {error}
                </div>
            )}


            {/* ================= SEARCH ================= */}

            <section className="room-search">

                <div className="search-box">

                    <span>
                        🔍
                    </span>

                    <input
                        type="text"
                        placeholder="Search rooms or subjects..."
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                    />

                </div>


                {/* Subject Filter */}

                <select
                    value={subjectFilter}
                    onChange={(e) =>
                        setSubjectFilter(e.target.value)
                    }
                >

                    <option value="all">
                        All Subjects
                    </option>

                    {subjects.map((subject) => (
                        <option
                            key={subject}
                            value={subject}
                        >
                            {subject}
                        </option>
                    ))}

                </select>


                {/* Room Filter */}

                <select
                    value={roomFilter}
                    onChange={(e) =>
                        setRoomFilter(e.target.value)
                    }
                >

                    <option value="all">
                        All Rooms
                    </option>

                    <option value="open">
                        Open Rooms
                    </option>

                    <option value="private">
                        Private Rooms
                    </option>

                </select>

            </section>


            {/* ================= ACTIVE ROOMS ================= */}

            <section className="active-rooms">

                <div className="rooms-heading">

                    <div>

                        <p className="room-label">
                            CURRENTLY ACTIVE
                        </p>

                        <h2>
                            Study Chambers
                        </h2>

                    </div>

                    <span className="room-count">
                        {filteredRooms.length} Rooms
                    </span>

                </div>


                {/* No rooms */}

                {filteredRooms.length === 0 && (

                    <div className="room-empty-state">

                        <h1>
                            🦉 No Rooms Found
                        </h1>

                        <p>
                            No magical study chamber matches
                            your search.
                        </p>

                        <button
                            className="create-room-btn"
                            onClick={() =>
                                navigate("/create-room")
                            }
                        >
                            🪄 Create a Room
                        </button>

                    </div>

                )}


                {/* Room Cards */}

                <div className="available-rooms">

                    {filteredRooms.map((room) => {

                        const isFull =
                            room.members.length >=
                            room.maxMembers;

                        const currentUser =
                            getCurrentUser();

                        const alreadyJoined =
                            currentUser &&
                            room.members.some(
                                (member) =>
                                    member.id ===
                                    currentUser.id
                            );

                        return (
                            <div
                                className="available-room-card"
                                key={room.id}
                            >

                                {/* Top */}

                                <div className="available-room-top">

                                    <div className="room-subject-icon">
                                        📚
                                    </div>

                                    <div>

                                        <h3>
                                            {room.roomName}
                                        </h3>

                                        <p>
                                            {room.subject}
                                        </p>

                                    </div>

                                    <span className="live-badge">
                                        ● LIVE
                                    </span>

                                </div>


                                {/* Description */}

                                <p className="room-description">
                                    {room.description}
                                </p>


                                {/* Metadata */}

                                <div className="room-meta">

                                    <span>
                                        👤 {room.host}
                                    </span>

                                    <span>
                                        👥 {room.members.length}
                                        {" / "}
                                        {room.maxMembers}
                                    </span>

                                    <span>
                                        ⏱ {room.pomodoroDuration} min
                                    </span>

                                </div>


                                {/* Join Button */}

                                <button
                                    className="join-room-btn"
                                    disabled={
                                        isFull &&
                                        !alreadyJoined
                                    }
                                    onClick={() =>
                                        handleJoinRoom(room)
                                    }
                                >
                                    {alreadyJoined
                                        ? "Enter Room"
                                        : isFull
                                            ? "Room Full"
                                            : "🪄 Join Room"}
                                </button>

                            </div>
                        );
                    })}

                </div>

            </section>


            {/* ================= FOOTER ================= */}

            <footer className="study-footer">

                <p>
                    ⚡ StudyHub — Where Wizards Study Together
                </p>

            </footer>

        </div>
    );
}

export default JoinRoom;