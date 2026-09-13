import "./auth.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

function SignUp() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        gender: "",
        dob: ""
    });

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    // Input handle karne ke liye
    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    // DOB ke according house decide hoga
    const getHouseFromDOB = (dob) => {

        const day = dob.getDate();

        const houses = [
            "gryffindor",
            "slytherin",
            "ravenclaw",
            "hufflepuff"
        ];

        return houses[(day - 1) % houses.length];
    };

    const handleSubmit = (e) => {

        e.preventDefault();

        setError("");
        setMessage("");

        // Basic validation
        if (
            !formData.name ||
            !formData.email ||
            !formData.password ||
            !formData.confirmPassword ||
            !formData.gender ||
            !formData.dob
        ) {
            setError("Please fill all the fields, young wizard.");
            return;
        }

        // Password check
        if (formData.password !== formData.confirmPassword) {
            setError("The passwords do not match.");
            return;
        }

        // Password length
        if (formData.password.length < 6) {
            setError(
                "Your magical password must contain at least 6 characters."
            );
            return;
        }

        // Check whether email already exists
        const existingUsers =
            JSON.parse(localStorage.getItem("studyhubUsers")) || [];

        const userAlreadyExists = existingUsers.some(
            (user) => user.email === formData.email
        );

        if (userAlreadyExists) {
            setError("An account with this Owl Address already exists.");
            return;
        }

        // House assign
        const house = getHouseFromDOB(formData.dob);

        console.log("DOB:", formData.dob);
        console.log("DAY:", formData.dob.getDate());
        console.log("HOUSE:", house);

        // New user
        const newUser = {
            id: Date.now(),
            name: formData.name,
            email: formData.email,
            password: formData.password,
            gender: formData.gender,
            dob: formData.dob,
            house: house,
            points: 0,
            studyHours: 0,
            createdAt: new Date().getFullYear()
        };

        // Save user
        existingUsers.push(newUser);

        localStorage.setItem(
            "studyhubUsers",
            JSON.stringify(existingUsers)
        );

        // Current user
        localStorage.setItem(
            "studyhubCurrentUser",
            JSON.stringify(newUser)
        );

        setMessage(
            `🎩 The Sorting Hat has chosen ${house.toUpperCase()}!`
        );

        // House page par bhejna
        setTimeout(() => {
            navigate(`/${house}`);
        }, 1500);
    };

    return (
        <div className="auth-page">

            <div className="auth-card">

                <div className="auth-logo">
                    ⚡ StudyHub
                </div>

                <p className="auth-label">
                    WELCOME, YOUNG WIZARD
                </p>

                <h1>
                    Join the Wizarding World
                </h1>

                <p className="auth-subtitle">
                    Create your account and let the Sorting Hat
                    decide where you belong.
                </p>

                <form onSubmit={handleSubmit}>

                    <div className="auth-field">
                        <label>Wizard Name</label>

                        <input
                            type="text"
                            name="name"
                            placeholder="Enter your name"
                            value={formData.name}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="auth-field">
                        <label>Owl Address</label>

                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="auth-field">
                        <label>Password</label>

                        <input
                            type="password"
                            name="password"
                            placeholder="Create a password"
                            value={formData.password}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="auth-field">
                        <label>Confirm Password</label>

                        <input
                            type="password"
                            name="confirmPassword"
                            placeholder="Confirm your password"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Gender */}
                    <div className="auth-field">
                        <label>Gender</label>

                        <select
                            name="gender"
                            value={formData.gender}
                            onChange={handleChange}
                        >
                            <option value="">
                                Select your gender
                            </option>

                            <option value="male">
                                Male
                            </option>

                            <option value="female">
                                Female
                            </option>
                        </select>
                    </div>

                    <div className="auth-field">

                        <label>Date of Birth</label>

                        <DatePicker
                            selected={formData.dob}
                            onChange={(date) =>
                                setFormData({
                                    ...formData,
                                    dob: date
                                })
                            }
                            dateFormat="dd/MM/yyyy"
                            placeholderText="DD/MM/YYYY"
                            showMonthDropdown
                            showYearDropdown
                            dropdownMode="select"
                            maxDate={new Date()}
                            className="dob-picker"
                        />

                    </div>

                    <p className="sorting-hat-text">
                        🎩 Your date of birth will determine
                        your Hogwarts house.
                    </p>

                    {error && (
                        <p className="auth-error">
                            {error}
                        </p>
                    )}

                    {message && (
                        <p className="auth-success">
                            {message}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="auth-btn"
                    >
                        🪄 Join Hogwarts
                    </button>

                </form>

                <p className="auth-switch">

                    Already a wizard?

                    <a
                        href="#"
                        onClick={(e) => {
                            e.preventDefault();
                            navigate("/login");
                        }}
                    >
                        Sign In
                    </a>

                </p>

            </div>

        </div>
    );
}

export default SignUp;