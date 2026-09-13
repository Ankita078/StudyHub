import { useState } from "react";
import "./calendar.css";

function Calendar() {
    const [currentDate, setCurrentDate] = useState(new Date());

    const [events, setEvents] = useState(() => {
        const savedEvents = localStorage.getItem("studyhubCalendarEvents");

        if (savedEvents) {
            return JSON.parse(savedEvents);
        }

        return [
            {
                id: 1,
                title: "Java Collections Assignment",
                date: "2026-09-20",
                type: "assignment",
            },
            {
                id: 2,
                title: "DSA Practice Set",
                date: "2026-09-25",
                type: "assignment",
            },
            {
                id: 3,
                title: "Daily Quest",
                date: "2026-09-15",
                type: "quest",
            },
        ];
    });

    const [showModal, setShowModal] = useState(false);

    const [taskData, setTaskData] = useState({
        title: "",
        date: "",
        description: "",
    });

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const monthName = currentDate.toLocaleString("default", {
        month: "long",
    });

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    /* ---------------- MONTH NAVIGATION ---------------- */

    const previousMonth = () => {
        setCurrentDate(new Date(year, month - 1, 1));
    };

    const nextMonth = () => {
        setCurrentDate(new Date(year, month + 1, 1));
    };

    const goToToday = () => {
        setCurrentDate(new Date());
    };

    /* ---------------- DATE ---------------- */

    const getDateString = (day) => {
        const m = String(month + 1).padStart(2, "0");
        const d = String(day).padStart(2, "0");

        return `${year}-${m}-${d}`;
    };

    const getEventsForDay = (day) => {
        const date = getDateString(day);

        return events.filter((event) => event.date === date);
    };

    /* ---------------- TODAY ---------------- */

    const today = new Date();

    const isToday = (day) => {
        return (
            day === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear()
        );
    };

    /* ---------------- ADD TASK ---------------- */

    const handleTaskChange = (e) => {
        setTaskData({
            ...taskData,
            [e.target.name]: e.target.value,
        });
    };

    const addTask = () => {
        if (!taskData.title || !taskData.date) {
            alert("Please enter task title and date.");
            return;
        }

        const newTask = {
            id: Date.now(),
            title: taskData.title,
            date: taskData.date,
            description: taskData.description,
            type: "personal",
        };

        const updatedEvents = [...events, newTask];

        setEvents(updatedEvents);

        localStorage.setItem(
            "studyhubCalendarEvents",
            JSON.stringify(updatedEvents)
        );

        setTaskData({
            title: "",
            date: "",
            description: "",
        });

        setShowModal(false);

        // Calendar ko task ke month par le jao
        const taskDate = new Date(taskData.date);

        setCurrentDate(
            new Date(
                taskDate.getFullYear(),
                taskDate.getMonth(),
                1
            )
        );
    };

    /* ---------------- DELETE TASK ---------------- */

    const deleteTask = (id) => {
        const updatedEvents = events.filter(
            (event) => event.id !== id
        );

        setEvents(updatedEvents);

        localStorage.setItem(
            "studyhubCalendarEvents",
            JSON.stringify(updatedEvents)
        );
    };

    /* ---------------- CALENDAR DAYS ---------------- */

    const calendarDays = [];

    for (let i = 0; i < firstDay; i++) {
        calendarDays.push(null);
    }

    for (let day = 1; day <= daysInMonth; day++) {
        calendarDays.push(day);
    }

    /* ---------------- SORT UPCOMING ---------------- */

    const upcomingEvents = [...events].sort(
        (a, b) =>
            new Date(a.date) - new Date(b.date)
    );

    return (
        <div className="calendar-page">

            {/* HEADER */}

            <div className="calendar-header">

                <div>
                    <p className="calendar-eyebrow">
                        STUDYHUB PLANNER
                    </p>

                    <h1>Study Calendar</h1>

                    <p>
                        Keep track of your quests, assignments and
                        important study dates.
                    </p>
                </div>

                <div className="calendar-header-actions">

                    <button
                        className="today-btn"
                        onClick={goToToday}
                    >
                        Today
                    </button>

                    <button
                        className="add-task-btn"
                        onClick={() => setShowModal(true)}
                    >
                        + Add Task
                    </button>

                </div>

            </div>

            {/* CALENDAR */}

            <section className="calendar-container">

                <div className="calendar-top">

                    <button
                        className="month-btn"
                        onClick={previousMonth}
                    >
                        ‹
                    </button>

                    <h2>
                        {monthName} {year}
                    </h2>

                    <button
                        className="month-btn"
                        onClick={nextMonth}
                    >
                        ›
                    </button>

                </div>

                <div className="calendar-weekdays">

                    <span>Sun</span>
                    <span>Mon</span>
                    <span>Tue</span>
                    <span>Wed</span>
                    <span>Thu</span>
                    <span>Fri</span>
                    <span>Sat</span>

                </div>

                <div className="calendar-grid">

                    {calendarDays.map((day, index) => {

                        if (!day) {
                            return (
                                <div
                                    className="calendar-day empty"
                                    key={`empty-${index}`}
                                />
                            );
                        }

                        const dayEvents =
                            getEventsForDay(day);

                        return (
                            <div
                                className={`calendar-day ${isToday(day) ? "today" : ""
                                    }`}
                                key={day}
                            >

                                <span className="day-number">
                                    {day}
                                </span>

                                <div className="day-events">

                                    {dayEvents.map((event) => (

                                        <div
                                            className={`calendar-event ${event.type}`}
                                            key={event.id}
                                            title={
                                                event.description ||
                                                event.title
                                            }
                                        >
                                            {event.title}
                                        </div>

                                    ))}

                                </div>

                            </div>
                        );
                    })}

                </div>

            </section>

            {/* UPCOMING */}

            <section className="upcoming-section">

                <div className="calendar-section-title">

                    <h2>Upcoming</h2>

                    <span>
                        Important dates in your study journey
                    </span>

                </div>

                <div className="upcoming-list">

                    {upcomingEvents.map((event) => (

                        <div
                            className="upcoming-item"
                            key={event.id}
                        >

                            <div className="upcoming-date">

                                <strong>
                                    {new Date(event.date).getDate()}
                                </strong>

                                <span>
                                    {new Date(
                                        event.date
                                    ).toLocaleString(
                                        "default",
                                        {
                                            month: "short",
                                        }
                                    )}
                                </span>

                            </div>

                            <div className="upcoming-info">

                                <h3>{event.title}</h3>

                                <p>
                                    {event.type === "assignment"
                                        ? "Assignment Deadline"
                                        : event.type === "quest"
                                            ? "Daily Quest"
                                            : "Personal Task"}
                                </p>

                            </div>

                            {event.type === "personal" && (
                                <button
                                    className="delete-task-btn"
                                    onClick={() =>
                                        deleteTask(event.id)
                                    }
                                >
                                    Delete
                                </button>
                            )}

                        </div>

                    ))}

                </div>

            </section>

            {/* ADD TASK MODAL */}

            {showModal && (

                <div className="task-modal-overlay">

                    <div className="task-modal">

                        <button
                            className="task-modal-close"
                            onClick={() => setShowModal(false)}
                        >
                            ×
                        </button>

                        <p className="calendar-eyebrow">
                            STUDYHUB PLANNER
                        </p>

                        <h2>Add New Task</h2>

                        <p className="task-modal-subtitle">
                            Add something important to your study
                            calendar.
                        </p>

                        <div className="task-form-group">

                            <label>Task Title</label>

                            <input
                                type="text"
                                name="title"
                                placeholder="e.g. Complete Java revision"
                                value={taskData.title}
                                onChange={handleTaskChange}
                            />

                        </div>

                        <div className="task-form-group">

                            <label>Date</label>

                            <input
                                type="date"
                                name="date"
                                value={taskData.date}
                                onChange={handleTaskChange}
                            />

                        </div>

                        <div className="task-form-group">

                            <label>Description</label>

                            <textarea
                                name="description"
                                rows="4"
                                placeholder="What do you need to complete?"
                                value={taskData.description}
                                onChange={handleTaskChange}
                            />

                        </div>

                        <div className="task-modal-actions">

                            <button
                                className="cancel-task-btn"
                                onClick={() =>
                                    setShowModal(false)
                                }
                            >
                                Cancel
                            </button>

                            <button
                                className="save-task-btn"
                                onClick={addTask}
                            >
                                Save Task
                            </button>

                        </div>

                    </div>

                </div>

            )}

        </div>
    );
}

export default Calendar;