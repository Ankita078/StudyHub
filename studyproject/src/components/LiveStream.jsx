import { useState } from "react";
import "./LiveStream.css";

function LiveStream({
    room,
    currentUser,
    onLeave,
    messages = [],
    messageText = "",
    setMessageText,
    sendMessage,
    startEditing,
    saveEditedMessage,
    cancelEditing,
    deleteMessage,
    editingMessageId,
    editingText,
    setEditingText
}) {

    const [pinnedUserId, setPinnedUserId] = useState(null);

    const [isCameraOn, setIsCameraOn] = useState(false);

    const [isMicOn, setIsMicOn] = useState(true);

    const [isScreenSharing, setIsScreenSharing] =
        useState(false);

    const [isFullscreen, setIsFullscreen] =
        useState(false);

    const [isChatOpen, setIsChatOpen] =
        useState(false);


    // =========================
    // PIN / UNPIN
    // =========================

    const togglePin = (memberId) => {
        setPinnedUserId((previous) =>
            previous === memberId
                ? null
                : memberId
        );
    };


    // =========================
    // CAMERA
    // =========================

    const toggleCamera = () => {
        setIsCameraOn((previous) => !previous);
    };


    // =========================
    // MIC
    // =========================

    const toggleMic = () => {
        setIsMicOn((previous) => !previous);
    };


    // =========================
    // SCREEN SHARE
    // =========================

    const toggleScreenShare = () => {
        setIsScreenSharing((previous) => !previous);
    };


    // =========================
    // FULLSCREEN
    // =========================

    const toggleFullscreen = () => {
        setIsFullscreen((previous) => !previous);

        if (isFullscreen) {
            setIsChatOpen(false);
        }
    };


    // =========================
    // VIDEO TILE
    // =========================

    const renderVideoTiles = () => {

        if (!room?.members?.length) {
            return (
                <div className="live-empty-state">
                    <div>🎥</div>

                    <h3>
                        Waiting for participants
                    </h3>

                    <p>
                        Your study chamber is ready.
                    </p>
                </div>
            );
        }


        return room.members.map((member) => {

            const isCurrentUser =
                currentUser &&
                member.id === currentUser.id;

            const isPinned =
                pinnedUserId === member.id;


            return (
                <div
                    className={`live-video-tile ${isPinned
                            ? "live-pinned-tile"
                            : ""
                        }`}
                    key={member.id}
                >

                    {/* VIDEO PLACEHOLDER */}

                    <div className="live-video-content">

                        <div className="live-avatar">
                            {member.name
                                .charAt(0)
                                .toUpperCase()}
                        </div>

                        <div className="live-user-name">

                            {member.name}

                            {isCurrentUser &&
                                " (You)"}

                            {member.isHost && (
                                <span className="live-host-badge">
                                    👑 Host
                                </span>
                            )}

                        </div>

                    </div>


                    {/* CAMERA OFF */}

                    {isCurrentUser &&
                        !isCameraOn && (
                            <div className="live-camera-status">
                                📷 Camera Off
                            </div>
                        )}


                    {/* PIN */}

                    <button
                        className="live-pin-btn"
                        onClick={() =>
                            togglePin(member.id)
                        }
                        title={
                            isPinned
                                ? "Unpin"
                                : "Pin"
                        }
                    >
                        {isPinned
                            ? "📌"
                            : "📍"}
                    </button>

                </div>
            );
        });
    };


    // =========================
    // CHAT DRAWER
    // =========================

    const renderChatDrawer = () => {

        if (!isChatOpen) {
            return null;
        }

        return (
            <div className="live-chat-drawer">

                <div className="live-chat-drawer-header">

                    <div>
                        <span>💬</span>

                        <strong>
                            Study Chat
                        </strong>
                    </div>

                    <button
                        onClick={() =>
                            setIsChatOpen(false)
                        }
                    >
                        ✕
                    </button>

                </div>


                <div className="live-chat-drawer-messages">

                    {messages.length === 0 ? (

                        <div className="live-chat-empty">
                            No messages yet.
                        </div>

                    ) : (

                        messages.map((message) => {

                            const isMyMessage =
                                currentUser &&
                                message.senderId ===
                                currentUser.id;

                            const isEditing =
                                editingMessageId ===
                                message.id;


                            return (
                                <div
                                    className={`live-chat-message ${isMyMessage
                                            ? "live-my-message"
                                            : ""
                                        }`}
                                    key={message.id}
                                >

                                    <strong>
                                        {message.senderName}

                                        {isMyMessage &&
                                            " (You)"}
                                    </strong>


                                    {isEditing ? (

                                        <div className="live-edit-box">

                                            <input
                                                value={
                                                    editingText
                                                }
                                                onChange={(e) =>
                                                    setEditingText(
                                                        e.target.value
                                                    )
                                                }
                                                autoFocus
                                            />

                                            <div>

                                                <button
                                                    onClick={() =>
                                                        saveEditedMessage(
                                                            message.id
                                                        )
                                                    }
                                                >
                                                    ✓
                                                </button>

                                                <button
                                                    onClick={
                                                        cancelEditing
                                                    }
                                                >
                                                    ✕
                                                </button>

                                            </div>

                                        </div>

                                    ) : (

                                        <>
                                            <p>
                                                {message.text}

                                                {message.edited && (
                                                    <small>
                                                        {" "}
                                                        (edited)
                                                    </small>
                                                )}
                                            </p>

                                            <div className="live-message-bottom">

                                                <small>
                                                    {message.time}
                                                </small>

                                                {isMyMessage && (
                                                    <div className="live-message-actions">

                                                        <button
                                                            onClick={() =>
                                                                startEditing(
                                                                    message
                                                                )
                                                            }
                                                        >
                                                            ✏️
                                                        </button>

                                                        <button
                                                            onClick={() =>
                                                                deleteMessage(
                                                                    message.id
                                                                )
                                                            }
                                                        >
                                                            🗑️
                                                        </button>

                                                    </div>
                                                )}

                                            </div>

                                        </>

                                    )}

                                </div>
                            );
                        })

                    )}

                </div>


                <div className="live-chat-input">

                    <input
                        type="text"
                        placeholder="Send a message..."
                        value={messageText}
                        onChange={(e) =>
                            setMessageText(
                                e.target.value
                            )
                        }
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                sendMessage();
                            }
                        }}
                    />

                    <button
                        onClick={sendMessage}
                    >
                        ➤
                    </button>

                </div>

            </div>
        );
    };


    return (
        <div
            className={`live-stream-wrapper ${isFullscreen
                    ? "live-fullscreen"
                    : ""
                }`}
        >

            {/* =========================
                LIVE VIDEO
            ========================= */}

            <div className="live-stream-video">

                {!isScreenSharing ? (

                    <div
                        className={`live-video-grid ${pinnedUserId
                                ? "has-pinned-video"
                                : ""
                            }`}
                    >
                        {renderVideoTiles()}
                    </div>

                ) : (

                    <div className="live-screen-share">

                        <div className="live-screen-icon">
                            🖥️
                        </div>

                        <h2>
                            Screen Sharing
                        </h2>

                        <p>
                            {currentUser?.name}
                            {" "}
                            is sharing their screen
                        </p>

                    </div>

                )}


                {/* FULLSCREEN CHAT BUTTON */}

                {isFullscreen && (
                    <button
                        className="live-chat-toggle"
                        onClick={() =>
                            setIsChatOpen(
                                (previous) =>
                                    !previous
                            )
                        }
                        title="Open chat"
                    >
                        💬
                    </button>
                )}


                {/* CHAT DRAWER */}

                {renderChatDrawer()}

            </div>


            {/* =========================
                CONTROLS
            ========================= */}

            <div className="live-stream-controls">

                <button
                    className={`live-control ${!isMicOn
                            ? "live-control-off"
                            : ""
                        }`}
                    onClick={toggleMic}
                    title={
                        isMicOn
                            ? "Mute"
                            : "Unmute"
                    }
                >
                    <span>
                        {isMicOn
                            ? "🎤"
                            : "🔇"}
                    </span>

                    <small>
                        {isMicOn
                            ? "Mic"
                            : "Unmute"}
                    </small>
                </button>


                <button
                    className={`live-control ${isCameraOn
                            ? "live-control-active"
                            : "live-control-off"
                        }`}
                    onClick={toggleCamera}
                    title="Camera"
                >
                    <span>📷</span>

                    <small>
                        {isCameraOn
                            ? "Camera"
                            : "Camera Off"}
                    </small>
                </button>


                <button
                    className={`live-control ${isScreenSharing
                            ? "live-control-active"
                            : ""
                        }`}
                    onClick={toggleScreenShare}
                    title="Share screen"
                >
                    <span>🖥️</span>

                    <small>
                        {isScreenSharing
                            ? "Stop Share"
                            : "Share"}
                    </small>
                </button>


                <button
                    className="live-control"
                    onClick={toggleFullscreen}
                    title={
                        isFullscreen
                            ? "Exit fullscreen"
                            : "Fullscreen"
                    }
                >
                    <span>
                        {isFullscreen
                            ? "⛶"
                            : "⛶"}
                    </span>

                    <small>
                        {isFullscreen
                            ? "Exit"
                            : "Full Screen"}
                    </small>
                </button>


                <button
                    className="live-leave-btn"
                    onClick={onLeave}
                >
                    📞
                    <span>Leave</span>
                </button>

            </div>

        </div>
    );
}

export default LiveStream;