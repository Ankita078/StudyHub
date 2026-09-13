import "./task.css";

import {
    useMemo,
    useState
}

    from "react";

import {
    useNavigate
}

    from "react-router-dom";

function Tasks() {
    const navigate = useNavigate();

    const [tasks,
        setTasks] = useState([{
            id: 1,
            title: "Aptitude",
            description: "Watch aptitude lecture",
            category: "Other",
            priority: "Low",
            dueDate: "2026-09-12",
            completed: false,
        }

            ,
        {
            id: 2,
            title: "Machine Learning",
            description: "Learn ML everyday",
            category: "ML",
            priority: "High",
            dueDate: "2026-09-13",
            completed: true,
        }

            ,
        {
            id: 3,
            title: "DSA",
            description: "Solve DSA questions on LeetCode daily",
            category: "DSA",
            priority: "High",
            dueDate: "2026-09-14",
            completed: true,
        }

            ,
        ]);

    const [showAddForm,
        setShowAddForm] = useState(false);

    const [newTask,
        setNewTask] = useState({
            title: "",
            description: "",
            category: "Other",
            priority: "Medium",
            dueDate: "",
        });

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const totalTasks = tasks.length;

    const completedTasks = tasks.filter((task) => task.completed).length;

    const pendingTasks = tasks.filter((task) => !task.completed).length;

    const overdueTasks = tasks.filter((task) => {
        if (task.completed || !task.dueDate) return false;

        const due = new Date(task.dueDate);
        due.setHours(0, 0, 0, 0);

        return due < today;
    }).length;

    const progress = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);


    const isOverdue = (task) => {
        if (task.completed || !task.dueDate) {
            return false;
        }

        const due = new Date(task.dueDate);
        due.setHours(0, 0, 0, 0);

        return due < today;
    }

        ;


    const formatDate = (date) => {
        if (!date) return "No deadline";

        return new Date(date).toLocaleDateString("en-US",
            {
                month: "short",
                day: "numeric",
                year: "numeric",
            });
    }

        ;


    const getPriorityClass = (priority) => {
        return priority.toLowerCase();
    }

        ;


    const toggleTask = (id) => {
        setTasks((previousTasks) => previousTasks.map((task) => task.id === id ? {
            ...task,
            completed: !task.completed,
        }

            : task));
    }

        ;


    const deleteTask = (id) => {
        const confirmed = window.confirm("Remove this quest from your journey?"
        );

        if (!confirmed) return;

        setTasks((previousTasks) => previousTasks.filter((task) => task.id !== id));
    }

        ;


    const editTask = (task) => {
        const updatedTitle = window.prompt("Modify your quest title:",
            task.title);

        if (updatedTitle === null) return;

        if (!updatedTitle.trim()) {
            alert("Quest title cannot be empty.");
            return;
        }

        setTasks((previousTasks) => previousTasks.map((item) => item.id === task.id ? {
            ...item,
            title: updatedTitle.trim(),
        }

            : item));
    }

        ;


    const handleInputChange = (event) => {
        const {
            name,
            value
        }

            = event.target;

        setNewTask((previous) => ({
            ...previous,
            [name]: value,
        }));
    }

        ;


    const addTask = (event) => {
        event.preventDefault();

        if (!newTask.title.trim()) {
            alert("Give your quest a name first.");
            return;
        }

        if (!newTask.description.trim()) {
            alert("Add a description for your quest.");
            return;
        }

        const task = {
            id: Date.now(),
            title: newTask.title.trim(),
            description: newTask.description.trim(),
            category: newTask.category,
            priority: newTask.priority,
            dueDate: newTask.dueDate,
            completed: false,
        }

            ;

        setTasks((previousTasks) => [...previousTasks,
            task,
        ]);

        setNewTask({
            title: "",
            description: "",
            category: "Other",
            priority: "Medium",
            dueDate: "",
        });

        setShowAddForm(false);
    }

        ;


    const sortedTasks = useMemo(() => {
        return [...tasks].sort((a, b) => {
            if (a.completed !== b.completed) {
                return a.completed ? 1 : -1;
            }

            if (isOverdue(a) !== isOverdue(b)) {
                return isOverdue(a) ? -1 : 1;
            }

            return (new Date(a.dueDate || "9999-12-31") - new Date(b.dueDate || "9999-12-31"));
        });
    }

        , [tasks]);


    return (<div className="tasks-page" > {
        /* NAVBAR */
    }

        <nav className="tasks-navbar" > <div className="tasks-logo"

            onClick={
                () => navigate("/")
            }

        > ⚡ StudyHub </div> <div className="tasks-nav-links" > <button onClick={
            () => navigate("/")
        }

        > Dashboard </button> <button onClick={
            () => navigate(-1)
        }

        > ← Back </button> </div> </nav> {
            /* MAIN */
        }

        <main className="tasks-container" > {
            /* HEADER */
        }

            <section className="tasks-header" > <div className="tasks-header-icon" > 📜 </div> <div> <h1>My Daily Quests</h1> <p> Every great wizard begins with a quest worth completing. </p> </div> </section> {
                /* STATS */
            }

            <section className="task-stats" > <div className="task-stat-card total" > <div className="stat-icon" > 📚 </div> <strong> {
                totalTasks
            }

            </strong> <span> Total Quests </span> </div> <div className="task-stat-card completed" > <div className="stat-icon" > ✅ </div> <strong> {
                completedTasks
            }

            </strong> <span> Quests Completed </span> </div> <div className="task-stat-card pending" > <div className="stat-icon" > ⏳ </div> <strong> {
                pendingTasks
            }

            </strong> <span> Quests Awaiting </span> </div> <div className="task-stat-card overdue" > <div className="stat-icon" > ⚠️ </div> <strong> {
                overdueTasks
            }

            </strong> <span> Overdue Quests </span> </div> </section> {
                /* PROGRESS */
            }

            <section className="quest-progress" > <div className="progress-heading" > <span> ✨ Quest Progress </span> <strong> {
                progress
            }

                % </strong> </div> <div className="progress-track" > <div className="progress-fill"

                    style={
                        {
                            width: `$ {
                progress
            }

            %`,
                        }
                    }

                ></div> </div> </section> {
                /* ADD BUTTON */
            }

            <div className="add-quest-wrapper" > <button className="add-quest-btn"

                onClick={
                    () => setShowAddForm((previous) => !previous)
                }

            > ✨ Begin New Quest </button> </div> {
                /* ADD FORM */
            }

            {
                showAddForm && (<form className="quest-form"

                    onSubmit={
                        addTask
                    }

                > <h2> 🪄 Begin a New Quest </h2> <div className="quest-form-grid" > <div className="form-group" > <label> Quest Name </label> <input type="text"
                    name="title"

                    value={
                        newTask.title
                    }

                    onChange={
                        handleInputChange
                    }

                    placeholder="e.g. Complete DSA practice"
                /> </div> <div className="form-group" > <label> Due Date </label> <input type="date"
                    name="dueDate"

                    value={
                        newTask.dueDate
                    }

                    onChange={
                        handleInputChange
                    }

                /> </div> <div className="form-group full-width" > <label> Quest Description </label> <textarea name="description"
                    value={
                        newTask.description
                    }

                    onChange={
                        handleInputChange
                    }

                    placeholder="What must you accomplish?"
                    rows="3"

                /> </div> <div className="form-group" > <label> Subject </label> <select name="category"
                    value={
                        newTask.category
                    }

                    onChange={
                        handleInputChange
                    }

                > <option value="Other" > Other </option> <option value="DSA" > DSA </option> <option value="Java" > Java </option> <option value="React" > React </option> <option value="Aptitude" > Aptitude </option> <option value="ML" > Machine Learning </option> </select> </div> <div className="form-group" > <label> Difficulty </label> <select name="priority"

                    value={
                        newTask.priority
                    }

                    onChange={
                        handleInputChange
                    }

                > <option value="Low" > Low </option> <option value="Medium" > Medium </option> <option value="High" > High </option> </select> </div> </div> <div className="quest-form-actions" > <button type="button"
                    className="cancel-quest-btn"

                    onClick={
                        () => setShowAddForm(false)
                    }

                > Cancel </button> <button type="submit"
                    className="save-quest-btn"
                > 🪄 Create Quest </button> </div> </form>)
            }


            {
                /* QUEST LIST */
            }

            <section className="quest-section" > <div className="quest-section-heading" > <div> <h2> 📜 Your Quests </h2> <p> Complete them one spell at a time. </p> </div> <span> {
                totalTasks
            }

                Quests </span> </div> {
                    sortedTasks.length === 0 ? (<div className="no-quests" > <div> 🪄 </div> <h3> Your quest board is empty </h3> <p> Begin a new quest and start your journey. </p> </div>) : (<div className="quest-grid" > {
                        sortedTasks.map((task) => {

                            const overdue = isOverdue(task);

                            return (<article className={
                                `quest-card $ {
                                    task.completed ? "quest-completed"
                                    : ""
                                }

                                $ {
                                    overdue ? "quest-overdue"
                                    : ""
                                }

                                `
                            }

                                key={
                                    task.id
                                }

                            > {
                                    /* CARD TOP */
                                }

                                <div className="quest-card-top" > <div> <h3> {
                                    task.title
                                }

                                </h3> <div className="quest-tags" > <span className="category-tag" > {
                                    task.category
                                }

                                </span> <span className={
                                    `priority-tag $ {
                                    getPriorityClass(task.priority)
                                }

                                `
                                }

                                > {
                                                task.priority
                                            }

                                        </span> </div> </div> {
                                        task.completed && (<span className="completed-mark" > ✓ </span>)
                                    }

                                </div> <div className="quest-divider" ></div> {
                                    /* DESCRIPTION */
                                }

                                <p className="quest-description" > {
                                    task.description
                                }

                                </p> {
                                    /* DATE */
                                }

                                <div className="quest-date" > 📜 Due by: {
                                    " "
                                }

                                    {
                                        formatDate(task.dueDate)
                                    }

                                </div> {
                                    /* STATUS */
                                }

                                {
                                    task.completed ? (<div className="quest-status completed-status" > ✓ Quest Completed </div>) : overdue ? (<div className="quest-status overdue-status" > ⚠ Quest Overdue </div>) : (<div className="quest-status pending-status" > ⏳ Quest Awaiting </div>)
                                }


                                {
                                    /* ACTIONS */
                                }

                                <div className="quest-actions" > <button className={
                                    task.completed ? "reopen-btn"
                                        : "complete-btn"
                                }

                                    onClick={
                                        () => toggleTask(task.id)
                                    }

                                > {
                                        task.completed ? "↩ Reopen Quest"
                                            : "✓ Complete Quest"
                                    }

                                </button> <button className="edit-quest-btn"

                                    onClick={
                                        () => editTask(task)
                                    }

                                > ✏ Modify </button> <button className="delete-quest-btn"

                                    onClick={
                                        () => deleteTask(task.id)
                                    }

                                > 🗑 Remove </button> </div> </article>);
                        })
                    }

                    </div>)
                }

            </section> </main> {
            /* FOOTER */
        }

        <footer className="tasks-footer" > <h3> StudyHub </h3> <p> Focus Together • Grow Together ⚡ </p> </footer> </div>);
}

export default Tasks;