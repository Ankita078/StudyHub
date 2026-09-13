import "./commonRoom.css";
import LiveStream from "./components/LiveStream";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getCurrentUser } from "./utils/userUtils";


function CommonRoom() {

    const navigate = useNavigate();

    // =========================
    // ROOM + USER
    // =========================

    const [room, setRoom] = useState(null);
    const [currentUser, setCurrentUser] = useState(null);

    useEffect(() => {

        const user = getCurrentUser();

        const savedRoom =
            JSON.parse(
                localStorage.getItem("studyhubCurrentRoom")
            );

        setCurrentUser(user);
        setRoom(savedRoom);

    }, []);


    // =========================
    // CHAT STATE
    // =========================

    const [messages, setMessages] = useState([
        {
            id: "1",
            senderId: "studyhub-system",
            senderName: "StudyHub",
            text: "Welcome to the study chamber! 🪄",
            time: "10:30 AM",
            edited: false
        }
    ]);

    const [messageText, setMessageText] = useState("");

    const [editingMessageId, setEditingMessageId] =
        useState(null);

    const [editingText, setEditingText] =
        useState("");



    // =========================
    // SEND MESSAGE
    // =========================

    const sendMessage = () => {

        if (!messageText.trim()) {
            return;
        }

        if (!currentUser) {
            return;
        }

        const newMessage = {
            id: Date.now().toString(),
            senderId: currentUser.id,
            senderName: currentUser.name,
            text: messageText.trim(),

            time: new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit"
            }),

            edited: false
        };

        setMessages((previousMessages) => [
            ...previousMessages,
            newMessage
        ]);

        setMessageText("");
    };


    // =========================
    // ENTER TO SEND
    // =========================

    const handleMessageKeyDown = (e) => {

        if (e.key === "Enter") {
            sendMessage();
        }

    };


    // =========================
    // START EDIT
    // =========================

    const startEditing = (message) => {

        setEditingMessageId(message.id);
        setEditingText(message.text);

    };


    // =========================
    // SAVE EDIT
    // =========================

    const saveEditedMessage = (messageId) => {

        if (!editingText.trim()) {
            return;
        }

        setMessages((previousMessages) =>
            previousMessages.map((message) => {

                if (message.id === messageId) {

                    return {
                        ...message,
                        text: editingText.trim(),
                        edited: true
                    };

                }

                return message;

            })
        );

        setEditingMessageId(null);
        setEditingText("");

    };


    // =========================
    // CANCEL EDIT
    // =========================

    const cancelEditing = () => {

        setEditingMessageId(null);
        setEditingText("");

    };


    // =========================
    // DELETE MESSAGE
    // =========================

    const deleteMessage = (messageId) => {

        setMessages((previousMessages) =>
            previousMessages.filter(
                (message) => message.id !== messageId
            )
        );

    };


    // =========================
    // LEAVE ROOM
    // =========================

    const handleLeaveRoom = () => {

        navigate("/");

    };


    // =========================
    // ROOM NOT FOUND
    // =========================

    if (!room) {

        return (
            <div className="room-empty-state">

                <h2>Study Room Not Found 🪄</h2>

                <p>
                    Please create or join a study room first.
                </p>

                <button
                    onClick={() => navigate("/join-room")}
                >
                    Join a Room
                </button>

            </div>
        );

    }


    return (

        <div className="study-room-page">

            {/* =================================
                NAVBAR
            ================================= */}

            <nav className="study-navbar">

                <div className="study-logo">

                    ⚡
                    <span>StudyHub</span>

                </div>


                <div className="study-nav-right">

                    <div className="logged-in-user">

                        👤 {currentUser?.name}

                    </div>

                    <button
                        className="study-nav-btn"
                        onClick={() => navigate("/")}
                    >
                        Dashboard
                    </button>

                    <button
                        className="study-nav-btn"
                        onClick={() => navigate("/create-room")}
                    >
                        Create Room
                    </button>

                    <button
                        className="study-nav-btn"
                        onClick={() => navigate("/join-room")}
                    >
                        Join Room
                    </button>

                </div>

            </nav>


            {/* =================================
                MAIN ROOM
            ================================= */}

            <main className="common-room-main">


                {/* =================================
                    LEFT SIDE
                ================================= */}

                <section className="common-room-left">


                    {/* ROOM INFO */}

                    <div className="room-info-bar">

                        <div>

                            <h1>
                                {room.roomName}
                            </h1>

                            <p>
                                {room.subject}
                                {" • "}
                                Hosted by{" "}
                                {room.host === currentUser?.name
                                    ? "You"
                                    : room.host}
                            </p>

                        </div>


                        <div className="room-live-status">

                            <span className="status-dot"></span>

                            Live

                        </div>

                    </div>


                    {/* =================================
    LIVE STUDY STREAM
================================= */}

                    <div className="main-video">

                        <LiveStream
                            room={room}
                            currentUser={currentUser}
                            onLeave={handleLeaveRoom}

                            messages={messages}
                            messageText={messageText}
                            setMessageText={setMessageText}
                            sendMessage={sendMessage}

                            startEditing={startEditing}
                            saveEditedMessage={saveEditedMessage}
                            cancelEditing={cancelEditing}
                            deleteMessage={deleteMessage}

                            editingMessageId={editingMessageId}
                            editingText={editingText}
                            setEditingText={setEditingText}
                        />

                    </div>

                </section>

                {/* =================================
                    RIGHT SIDEBAR
                ================================= */}

                <aside className="common-room-sidebar">


                    {/* =================================
                        PARTICIPANTS PANEL
                    ================================= */}

                    <div className="participants-panel">

                        <div className="panel-heading">

                            <div>

                                <span className="panel-icon">
                                    👥
                                </span>

                                Participants

                            </div>

                            <span>
                                {room.members.length}
                            </span>

                        </div>


                        <div className="participants-list">

                            {room.members.map((member) => {

                                const isCurrentUser =
                                    currentUser &&
                                    member.id === currentUser.id;

                                return (

                                    <div
                                        className="participant"
                                        key={member.id}
                                    >

                                        <div className="participant-avatar">

                                            {member.name
                                                .charAt(0)
                                                .toUpperCase()}

                                        </div>


                                        <div className="participant-info">

                                            <strong>

                                                {member.name}

                                                {isCurrentUser &&
                                                    " (You)"}

                                                {member.isHost &&
                                                    " 👑"}

                                            </strong>

                                            <small>

                                                {member.isHost
                                                    ? "Host"
                                                    : "Student"}

                                            </small>

                                        </div>


                                        <span className="online-dot"></span>

                                    </div>

                                );

                            })}

                        </div>

                    </div>


                    {/* =================================
                        CHAT PANEL
                    ================================= */}

                    <div className="chat-panel">


                        {/* CHAT HEADER */}

                        <div className="chat-header">

                            <h2>
                                💬 Study Chat
                            </h2>

                            <span>
                                <span className="online-dot"></span>
                                {room.members.length} online
                            </span>

                        </div>


                        {/* CHAT MESSAGES */}

                        <div className="chat-messages">

                            {messages.map((message) => {

                                const isMyMessage =
                                    currentUser &&
                                    message.senderId ===
                                    currentUser.id;

                                const isEditing =
                                    editingMessageId ===
                                    message.id;


                                return (

                                    <div
                                        className={`chat-message ${isMyMessage
                                            ? "my-message"
                                            : ""
                                            }`}
                                        key={message.id}
                                    >


                                        {/* MESSAGE NAME */}

                                        <strong>

                                            {message.senderName}

                                            {isMyMessage &&
                                                " (You)"}

                                        </strong>


                                        {/* EDIT MODE */}

                                        {isEditing ? (

                                            <div className="message-edit-box">

                                                <input
                                                    type="text"
                                                    value={editingText}
                                                    onChange={(e) =>
                                                        setEditingText(
                                                            e.target.value
                                                        )
                                                    }
                                                    autoFocus
                                                />


                                                <div className="message-edit-actions">

                                                    <button
                                                        onClick={() =>
                                                            saveEditedMessage(
                                                                message.id
                                                            )
                                                        }
                                                    >
                                                        ✓ Save
                                                    </button>


                                                    <button
                                                        onClick={
                                                            cancelEditing
                                                        }
                                                    >
                                                        ✕ Cancel
                                                    </button>

                                                </div>

                                            </div>

                                        ) : (

                                            <>

                                                {/* MESSAGE TEXT */}

                                                <p>

                                                    {message.text}

                                                    {message.edited && (
                                                        <small className="edited-label">
                                                            {" "}
                                                            (edited)
                                                        </small>
                                                    )}

                                                </p>


                                                {/* TIME */}

                                                <small className="message-time">

                                                    {message.time}

                                                </small>


                                                {/* EDIT DELETE */}

                                                {isMyMessage && (

                                                    <div className="message-actions">

                                                        <button
                                                            onClick={() =>
                                                                startEditing(
                                                                    message
                                                                )
                                                            }
                                                            title="Edit message"
                                                        >
                                                            ✏️
                                                        </button>


                                                        <button
                                                            onClick={() =>
                                                                deleteMessage(
                                                                    message.id
                                                                )
                                                            }
                                                            title="Delete message"
                                                        >
                                                            🗑️
                                                        </button>

                                                    </div>

                                                )}

                                            </>

                                        )}

                                    </div>

                                );

                            })}

                        </div>


                        {/* =================================
                            CHAT INPUT
                        ================================= */}

                        <div className="chat-input">

                            <input
                                type="text"
                                placeholder="Type a message..."
                                value={messageText}
                                onChange={(e) =>
                                    setMessageText(
                                        e.target.value
                                    )
                                }
                                onKeyDown={
                                    handleMessageKeyDown
                                }
                            />


                            <button
                                onClick={sendMessage}
                                title="Send message"
                            >
                                ➤
                            </button>

                        </div>

                    </div>

                </aside>

            </main>


            {/* =================================
                FOOTER
            ================================= */}

            <footer className="study-footer">

                StudyHub
                {" • "}
                Focus Together
                {" • "}
                Grow Together ⚡

            </footer>

        </div >
    );
}

export default CommonRoom;