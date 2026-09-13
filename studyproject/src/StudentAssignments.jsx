import { useState } from "react";
import "./assignment.css";

function StudentAssignments() {
    const [assignments, setAssignments] = useState([
        {
            id: 1,
            title: "Java Collections Assignment",
            description:
                "Solve questions based on ArrayList, LinkedList, HashMap and HashSet.",
            deadline: "2026-09-20",
            marks: 20,
            status: "Pending",
        },
        {
            id: 2,
            title: "DSA Practice Set",
            description:
                "Complete the given problems on arrays, linked lists and stacks.",
            deadline: "2026-09-25",
            marks: 30,
            status: "Pending",
        },
    ]);

    const [selectedAssignment, setSelectedAssignment] = useState(null);
    const [answer, setAnswer] = useState("");

    const handleSubmit = () => {
        if (!answer.trim()) {
            alert("Please write your answer before submitting.");
            return;
        }

        setAssignments(
            assignments.map((assignment) =>
                assignment.id === selectedAssignment.id
                    ? {
                        ...assignment,
                        status: "Submitted",
                    }
                    : assignment
            )
        );

        setSelectedAssignment(null);
        setAnswer("");

        alert("Assignment submitted successfully!");
    };

    return (
        <div className="assignment-page">

            {/* Header */}
            <div className="assignment-header">
                <p className="assignment-eyebrow">
                    YOUR STUDY CHAMBER
                </p>

                <h1>My Assignments</h1>

                <p>
                    Complete the academic quests assigned to you
                    and keep your progress on track.
                </p>
            </div>

            {/* Assignment List */}
            <section className="assignment-list-section">

                <div className="assignment-section-title">
                    <h2>Available Assignments</h2>

                    <span>
                        {assignments.length} assignment
                        {assignments.length !== 1 ? "s" : ""}
                    </span>
                </div>

                <div className="assignment-grid">

                    {assignments.map((assignment) => (

                        <div
                            className="assignment-card"
                            key={assignment.id}
                        >

                            <div className="assignment-card-top">

                                <span
                                    className={
                                        assignment.status === "Submitted"
                                            ? "assignment-status active"
                                            : "assignment-status pending"
                                    }
                                >
                                    {assignment.status}
                                </span>

                                <span className="assignment-marks">
                                    {assignment.marks} Marks
                                </span>

                            </div>

                            <h3>{assignment.title}</h3>

                            <p className="assignment-description">
                                {assignment.description}
                            </p>

                            <div className="assignment-meta">

                                <div>
                                    <span>Deadline</span>

                                    <strong>
                                        {assignment.deadline}
                                    </strong>
                                </div>

                                <div>
                                    <span>Maximum Marks</span>

                                    <strong>
                                        {assignment.marks}
                                    </strong>
                                </div>

                            </div>

                            <div className="assignment-actions">

                                <button
                                    type="button"
                                    onClick={() =>
                                        setSelectedAssignment(assignment)
                                    }
                                >
                                    {assignment.status === "Submitted"
                                        ? "View Submission"
                                        : "View & Submit"}
                                </button>

                            </div>

                        </div>

                    ))}

                </div>

            </section>

            {/* Submission Modal */}
            {selectedAssignment && (
                <div className="assignment-modal-overlay">

                    <div className="assignment-modal">

                        <button
                            className="assignment-modal-close"
                            onClick={() => {
                                setSelectedAssignment(null);
                                setAnswer("");
                            }}
                        >
                            ×
                        </button>

                        <p className="assignment-eyebrow">
                            ACADEMIC QUEST
                        </p>

                        <h2>
                            {selectedAssignment.title}
                        </h2>

                        <p className="modal-description">
                            {selectedAssignment.description}
                        </p>

                        <div className="modal-info">

                            <div>
                                <span>Deadline</span>
                                <strong>
                                    {selectedAssignment.deadline}
                                </strong>
                            </div>

                            <div>
                                <span>Marks</span>
                                <strong>
                                    {selectedAssignment.marks}
                                </strong>
                            </div>

                        </div>

                        {selectedAssignment.status === "Submitted" ? (
                            <div className="submitted-message">
                                <h3>Assignment Submitted</h3>

                                <p>
                                    Your response has already been submitted.
                                    The host can now review your work.
                                </p>
                            </div>
                        ) : (
                            <>
                                <label className="answer-label">
                                    Your Answer
                                </label>

                                <textarea
                                    className="assignment-answer"
                                    rows="8"
                                    placeholder="Write your answer here..."
                                    value={answer}
                                    onChange={(e) =>
                                        setAnswer(e.target.value)
                                    }
                                />

                                <button
                                    className="create-assignment-btn"
                                    onClick={handleSubmit}
                                >
                                    Submit Assignment
                                </button>
                            </>
                        )}

                    </div>

                </div>
            )}

        </div>
    );
}

export default StudentAssignments;