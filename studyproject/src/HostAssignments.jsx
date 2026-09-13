import "./assignment.css";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

function HostAssignments() {

    const navigate = useNavigate();

    const [showForm, setShowForm] = useState(false);

    const [editingId, setEditingId] = useState(null);

    const [assignments, setAssignments] = useState([
        {
            id: 1,
            title: "Java OOP Concepts",
            description:
                "Prepare notes and examples for inheritance, polymorphism and abstraction.",
            deadline: "2026-09-15T18:00",
            marks: 100,
            status: "Active"
        },
        {
            id: 2,
            title: "DSA Practice",
            description:
                "Solve the given array and linked list problems.",
            deadline: "2026-09-18T20:00",
            marks: 50,
            status: "Active"
        },
        {
            id: 3,
            title: "Spring Boot Basics",
            description:
                "Create a short explanation of REST APIs and Spring Boot architecture.",
            deadline: "2026-09-10T18:00",
            marks: 100,
            status: "Deadline Passed"
        }
    ]);

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        deadline: "",
        marks: 100
    });


    const handleChange = (event) => {

        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };


    const handleSubmit = (event) => {

        event.preventDefault();

        if (
            !formData.title.trim() ||
            !formData.description.trim() ||
            !formData.deadline
        ) {
            alert("Please fill all required fields.");
            return;
        }


        if (editingId) {

            setAssignments((previous) =>
                previous.map((assignment) =>
                    assignment.id === editingId
                        ? {
                            ...assignment,
                            title: formData.title.trim(),
                            description:
                                formData.description.trim(),
                            deadline: formData.deadline,
                            marks: Number(formData.marks)
                        }
                        : assignment
                )
            );

        } else {

            const newAssignment = {
                id: Date.now(),

                title: formData.title.trim(),

                description:
                    formData.description.trim(),

                deadline: formData.deadline,

                marks: Number(formData.marks),

                status: "Active"
            };

            setAssignments((previous) => [
                newAssignment,
                ...previous
            ]);
        }


        resetForm();
    };


    const resetForm = () => {

        setFormData({
            title: "",
            description: "",
            deadline: "",
            marks: 100
        });

        setEditingId(null);

        setShowForm(false);
    };


    const handleEdit = (assignment) => {

        setFormData({
            title: assignment.title,
            description: assignment.description,
            deadline: assignment.deadline,
            marks: assignment.marks
        });

        setEditingId(assignment.id);

        setShowForm(true);
    };


    const handleDelete = (id) => {

        const confirmDelete =
            window.confirm(
                "Are you sure you want to remove this assignment?"
            );

        if (!confirmDelete) return;

        setAssignments((previous) =>
            previous.filter(
                (assignment) =>
                    assignment.id !== id
            )
        );
    };


    const getStatus = (assignment) => {

        const deadline =
            new Date(assignment.deadline);

        return deadline < new Date()
            ? "Deadline Passed"
            : "Active";
    };


    const formatDate = (date) => {

        return new Date(date).toLocaleString(
            "en-IN",
            {
                day: "2-digit",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit"
            }
        );
    };


    return (
        <div className="assignment-page">

            {/* ================= NAVBAR ================= */}

            <nav className="assignment-navbar">

                <div
                    className="assignment-logo"
                    onClick={() => navigate("/")}
                >
                    ⚡ StudyHub
                </div>


                <div className="assignment-nav-links">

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

                    <button
                        onClick={() => navigate(-1)}
                    >
                        ← Back
                    </button>

                </div>

            </nav>


            {/* ================= MAIN ================= */}

            <main className="assignment-container">


                {/* HEADER */}

                <section className="assignment-header">

                    <div className="assignment-header-icon">
                        📜
                    </div>

                    <div>

                        <h1>
                            Assignment Board
                        </h1>

                        <p>
                            Set quests for the members of your study chamber.
                        </p>

                    </div>


                    <button
                        className="create-assignment-btn"
                        onClick={() => {
                            setEditingId(null);
                            setShowForm(true);
                        }}
                    >
                        + Create Assignment
                    </button>

                </section>


                {/* ================= FORM ================= */}

                {showForm && (

                    <section className="assignment-form">

                        <div className="form-title-row">

                            <div>

                                <span className="form-small-title">
                                    {editingId
                                        ? "EDIT QUEST"
                                        : "NEW QUEST"}
                                </span>

                                <h2>
                                    {editingId
                                        ? "Modify Assignment"
                                        : "Create a New Assignment"}
                                </h2>

                            </div>

                            <button
                                className="close-form-btn"
                                onClick={resetForm}
                            >
                                ×
                            </button>

                        </div>


                        <form onSubmit={handleSubmit}>

                            <div className="assignment-form-grid">


                                <div className="assignment-field">

                                    <label>
                                        Assignment Title
                                    </label>

                                    <input
                                        type="text"
                                        name="title"
                                        placeholder="e.g. Java OOP Concepts"
                                        value={formData.title}
                                        onChange={handleChange}
                                    />

                                </div>


                                <div className="assignment-field">

                                    <label>
                                        Maximum Marks
                                    </label>

                                    <input
                                        type="number"
                                        name="marks"
                                        min="1"
                                        value={formData.marks}
                                        onChange={handleChange}
                                    />

                                </div>


                                <div className="assignment-field full">

                                    <label>
                                        Description
                                    </label>

                                    <textarea
                                        name="description"
                                        rows="4"
                                        placeholder="Describe what your fellow wizards need to complete..."
                                        value={formData.description}
                                        onChange={handleChange}
                                    />

                                </div>


                                <div className="assignment-field">

                                    <label>
                                        Submission Deadline
                                    </label>

                                    <input
                                        type="datetime-local"
                                        name="deadline"
                                        value={formData.deadline}
                                        onChange={handleChange}
                                    />

                                </div>

                            </div>


                            <div className="assignment-form-actions">

                                <button
                                    type="button"
                                    className="assignment-cancel-btn"
                                    onClick={resetForm}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="assignment-save-btn"
                                >
                                    {editingId
                                        ? "Save Changes"
                                        : "Create Quest"}
                                </button>

                            </div>

                        </form>

                    </section>

                )}


                {/* ================= SUMMARY ================= */}

                <div className="assignment-summary">

                    <div>

                        <h2>
                            📚 Your Assignments
                        </h2>

                        <p>
                            Manage the academic quests assigned to your chamber.
                        </p>

                    </div>

                    <span>
                        {assignments.length} Assignments
                    </span>

                </div>


                {/* ================= ASSIGNMENTS ================= */}

                {assignments.length === 0 ? (

                    <div className="assignment-empty">

                        <div>
                            📜
                        </div>

                        <h3>
                            No quests yet
                        </h3>

                        <p>
                            Create your first assignment for the study chamber.
                        </p>

                    </div>

                ) : (

                    <section className="assignment-grid">

                        {assignments.map(
                            (assignment) => {

                                const status =
                                    getStatus(
                                        assignment
                                    );

                                return (

                                    <article
                                        className="assignment-card"
                                        key={assignment.id}
                                    >

                                        {/* TOP */}

                                        <div className="assignment-card-top">

                                            <span className="marks-badge">
                                                {assignment.marks} Marks
                                            </span>

                                            <span
                                                className={
                                                    status ===
                                                        "Active"
                                                        ? "assignment-status active"
                                                        : "assignment-status passed"
                                                }
                                            >
                                                {status}
                                            </span>

                                        </div>


                                        {/* TITLE */}

                                        <h3>
                                            {assignment.title}
                                        </h3>


                                        {/* DESCRIPTION */}

                                        <p className="assignment-description">
                                            {assignment.description}
                                        </p>


                                        {/* META */}

                                        <div className="assignment-meta">

                                            <span>
                                                📅 Due:{" "}
                                                <strong>
                                                    {formatDate(
                                                        assignment.deadline
                                                    )}
                                                </strong>
                                            </span>

                                            <span>
                                                👤 Created by{" "}
                                                <strong>
                                                    You
                                                </strong>
                                            </span>

                                        </div>


                                        <div className="assignment-divider"></div>


                                        {/* ACTIONS */}

                                        <div className="assignment-actions">

                                            <button
                                                className="view-assignment-btn"
                                                onClick={() =>
                                                    alert(
                                                        `Viewing ${assignment.title}`
                                                    )
                                                }
                                            >
                                                View Assignment
                                            </button>


                                            <button
                                                className="edit-assignment-btn"
                                                onClick={() =>
                                                    handleEdit(
                                                        assignment
                                                    )
                                                }
                                            >
                                                Edit
                                            </button>


                                            <button
                                                className="delete-assignment-btn"
                                                onClick={() =>
                                                    handleDelete(
                                                        assignment.id
                                                    )
                                                }
                                            >
                                                Delete
                                            </button>

                                        </div>

                                    </article>

                                );
                            }
                        )}

                    </section>

                )}

            </main>


            {/* FOOTER */}

            <footer className="assignment-footer">

                <h3>
                    StudyHub
                </h3>

                <p>
                    Guide the quest. Share the knowledge. ⚡
                </p>

            </footer>

        </div>
    );
}

export default HostAssignments;