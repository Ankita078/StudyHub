import "./studyroom.css";
import "./privateRoom.css";

import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    addStudyHours,
    updateCurrentUser,
    getCurrentUserHouse
} from "./utils/userUtils";

import { addPoints } from "./utils/pointsUtils";

import LiveStream from "./components/LiveStream";


function PrivateRoom() {

    const navigate = useNavigate();


    // =========================================
    // POMODORO
    // =========================================

    const POMODORO_OPTIONS = {
        short: 25 * 60,
        long: 50 * 60
    };

    const [selectedDuration, setSelectedDuration] =
        useState("short");

    const [timeLeft, setTimeLeft] =
        useState(POMODORO_OPTIONS.short);

    const [isRunning, setIsRunning] =
        useState(false);

    const elapsedTimeRef = useRef(0);


    // =========================================
    // TODAY'S TASKS
    // =========================================

    const [tasks, setTasks] = useState([
        {
            id: 1,
            text: "Complete Java revision",
            completed: true
        },
        {
            id: 2,
            text: "Practice DSA",
            completed: true
        },
        {
            id: 3,
            text: "Revise React",
            completed: false
        }
    ]);

    const [newTask, setNewTask] = useState("");


    // =========================================
    // QUICK NOTES
    // =========================================

    const [notes, setNotes] = useState(
        localStorage.getItem("privateRoomNotes") || ""
    );

    const [notesSaved, setNotesSaved] =
        useState(false);


    // =========================================
    // TIMER
    // =========================================

    useEffect(() => {

        if (!isRunning) {
            return;
        }

        const timer = setInterval(() => {

            elapsedTimeRef.current += 1;

            setTimeLeft((previousTime) => {

                if (previousTime <= 1) {

                    clearInterval(timer);

                    setIsRunning(false);

                    completeStudySession();

                    return 0;
                }

                return previousTime - 1;
            });

        }, 1000);


        return () => {
            clearInterval(timer);
        };

    }, [isRunning]);


    // =========================================
    // FORMAT TIME
    // =========================================

    const formatTime = (seconds) => {

        const minutes = Math.floor(seconds / 60);

        const remainingSeconds = seconds % 60;

        return `${String(minutes).padStart(2, "0")}:${String(
            remainingSeconds
        ).padStart(2, "0")}`;
    };


    // =========================================
    // SAVE STUDY TIME
    // =========================================

    const saveStudyTime = (seconds) => {

        if (seconds <= 0) {
            return;
        }

        const studyHours = seconds / 3600;

        addStudyHours(studyHours);
    };


    // =========================================
    // START / PAUSE
    // =========================================

    const handleStartPause = () => {

        if (isRunning) {

            saveStudyTime(
                elapsedTimeRef.current
            );

            elapsedTimeRef.current = 0;

            setIsRunning(false);

            return;
        }

        setIsRunning(true);
    };


    // =========================================
    // RESET
    // =========================================

    const handleReset = () => {

        setIsRunning(false);

        setTimeLeft(
            POMODORO_OPTIONS[selectedDuration]
        );

        elapsedTimeRef.current = 0;
    };


    // =========================================
    // CHANGE POMODORO
    // =========================================

    const changeDuration = (duration) => {

        if (isRunning) {
            return;
        }

        setSelectedDuration(duration);

        setTimeLeft(
            POMODORO_OPTIONS[duration]
        );

        elapsedTimeRef.current = 0;
    };


    // =========================================
    // COMPLETE SESSION
    // =========================================

    const completeStudySession = () => {

        const currentUser =
            JSON.parse(
                localStorage.getItem(
                    "studyhubCurrentUser"
                )
            );

        if (!currentUser) {
            return;
        }


        saveStudyTime(
            elapsedTimeRef.current
        );


        // Add House Points
        addPoints(10);


        // Increase completed sessions
        updateCurrentUser({

            completedSessions:
                (currentUser.completedSessions || 0) + 1

        });


        elapsedTimeRef.current = 0;


        setTimeLeft(
            POMODORO_OPTIONS[selectedDuration]
        );


        alert(
            "🎉 Study Session Complete! You earned 10 House Points!"
        );
    };


    // =========================================
    // TASK FUNCTIONS
    // =========================================

    const toggleTask = (id) => {

        setTasks((previousTasks) =>
            previousTasks.map((task) =>
                task.id === id
                    ? {
                        ...task,
                        completed: !task.completed
                    }
                    : task
            )
        );
    };


    const addTask = () => {

        if (!newTask.trim()) {
            return;
        }

        const task = {
            id: Date.now(),
            text: newTask.trim(),
            completed: false
        };

        setTasks((previousTasks) => [
            ...previousTasks,
            task
        ]);

        setNewTask("");
    };


    const deleteTask = (id) => {

        setTasks((previousTasks) =>
            previousTasks.filter(
                (task) => task.id !== id
            )
        );
    };


    const handleTaskKeyDown = (e) => {

        if (e.key === "Enter") {
            addTask();
        }
    };


    // =========================================
    // SAVE NOTES
    // =========================================

    const saveNotes = () => {

        localStorage.setItem(
            "privateRoomNotes",
            notes
        );

        setNotesSaved(true);

        setTimeout(() => {
            setNotesSaved(false);
        }, 1500);
    };


    // =========================================
    // LEAVE ROOM
    // =========================================

    const handleLeaveRoom = () => {

        const house = getCurrentUserHouse();

        if (house) {
            navigate(`/${house}`);
        } else {
            navigate("/");
        }

    };


    // =========================================
    // UI
    // =========================================

    return (

        <div className="study-room private-room">


            {/* =====================================
                NAVBAR
            ===================================== */}

            <nav className="room-navbar">

                <div className="room-logo">

                    <h2>
                        ⚡ StudyHub
                    </h2>

                </div>


                <div className="room-title">

                    <span>
                        Private Study Chamber
                    </span>

                </div>


                <button
                    className="leave-btn"
                    onClick={handleLeaveRoom}
                >
                    Leave Room
                </button>

            </nav>



            {/* =====================================
                HEADER
            ===================================== */}

            <section className="room-header private-room-header">

                <div>



                    <h1>
                        Your Personal Study Space
                    </h1>

                    <p className="room-description">
                        A quiet space to focus, learn and get things done.
                    </p>

                </div>


                <div className="room-status">

                    <span className="status-dot"></span>

                    <span>
                        Private
                    </span>

                </div>

            </section>



            {/* =====================================
                MAIN PRIVATE ROOM
            ===================================== */}

            <main className="private-room-content">


                {/* =================================
                    LIVE VIDEO
                ================================= */}

                <section className="private-video-section">

                    <div className="private-video">

                        <LiveStream />

                    </div>

                </section>



                {/* =================================
                    POMODORO
                ================================= */}

                <section className="private-pomodoro">

                    <div className="pomodoro-title">

                        <span>
                            🍅
                        </span>

                        <h3>
                            Pomodoro
                        </h3>

                    </div>


                    <div className="pomodoro-content">


                        {/* DURATION */}

                        <div className="pomodoro-options">

                            <button
                                className={
                                    selectedDuration === "short"
                                        ? "active"
                                        : ""
                                }
                                onClick={() =>
                                    changeDuration("short")
                                }
                            >
                                25 min
                            </button>


                            <button
                                className={
                                    selectedDuration === "long"
                                        ? "active"
                                        : ""
                                }
                                onClick={() =>
                                    changeDuration("long")
                                }
                            >
                                50 min
                            </button>

                        </div>


                        {/* TIMER */}

                        <div className="pomodoro-timer">

                            {formatTime(timeLeft)}

                        </div>


                        {/* BUTTONS */}

                        <div className="pomodoro-buttons">

                            <button
                                className="pomodoro-start"
                                onClick={handleStartPause}
                            >
                                {isRunning
                                    ? "Pause"
                                    : "▶ Start"}
                            </button>


                            <button
                                className="pomodoro-reset"
                                onClick={handleReset}
                            >
                                ↻ Reset
                            </button>

                        </div>

                    </div>

                </section>



                {/* =================================
                    TODAY'S FOCUS + QUICK NOTES
                ================================= */}

                <section className="private-bottom-grid">


                    {/* =================================
                        TODAY'S FOCUS
                    ================================= */}

                    <div className="private-card focus-card">

                        <div className="private-card-heading">

                            <div>

                                <span className="card-heading-icon">
                                    🎯
                                </span>

                                <h3>
                                    Today's Focus
                                </h3>

                            </div>


                            <span className="task-count">
                                {tasks.filter(
                                    (task) => task.completed
                                ).length}
                                /
                                {tasks.length}
                            </span>

                        </div>



                        {/* TASK LIST */}

                        <div className="task-list">

                            {tasks.map((task) => (

                                <div
                                    className="focus-task"
                                    key={task.id}
                                >

                                    <button
                                        className={
                                            task.completed
                                                ? "task-check completed"
                                                : "task-check"
                                        }
                                        onClick={() =>
                                            toggleTask(task.id)
                                        }
                                    >
                                        {task.completed
                                            ? "✓"
                                            : ""}
                                    </button>


                                    <span
                                        className={
                                            task.completed
                                                ? "task-text completed-text"
                                                : "task-text"
                                        }
                                    >
                                        {task.text}
                                    </span>


                                    <button
                                        className="delete-task"
                                        onClick={() =>
                                            deleteTask(task.id)
                                        }
                                        title="Delete task"
                                    >
                                        🗑
                                    </button>

                                </div>

                            ))}

                        </div>



                        {/* ADD TASK */}

                        <div className="add-task-box">

                            <input
                                type="text"
                                value={newTask}
                                onChange={(e) =>
                                    setNewTask(e.target.value)
                                }
                                onKeyDown={handleTaskKeyDown}
                                placeholder="Add a new task..."
                            />


                            <button
                                onClick={addTask}
                            >
                                + Add
                            </button>

                        </div>

                    </div>



                    {/* =================================
                        QUICK NOTES
                    ================================= */}

                    <div className="private-card notes-card">

                        <div className="private-card-heading">

                            <div>

                                <span className="card-heading-icon">
                                    📄
                                </span>

                                <h3>
                                    Quick Notes
                                </h3>

                            </div>

                        </div>


                        <textarea
                            value={notes}
                            onChange={(e) =>
                                setNotes(e.target.value)
                            }
                            placeholder="Write something..."
                        />


                        <div className="notes-footer">

                            {notesSaved && (
                                <span className="notes-saved">
                                    Saved ✓
                                </span>
                            )}

                            <button
                                className="save-notes-btn"
                                onClick={saveNotes}
                            >
                                💾 Save Notes
                            </button>

                        </div>

                    </div>


                </section>


            </main>



            {/* =====================================
                FOOTER
            ===================================== */}

            <footer className="room-footer">

                <p>
                    StudyHub • Mischief Managed.
                </p>

            </footer>


        </div>
    );
}


export default PrivateRoom;