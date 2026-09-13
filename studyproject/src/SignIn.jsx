import "./auth.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function SignIn() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [rememberMe, setRememberMe] = useState(false);
    const [error, setError] = useState("");

    // Input handle
    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));

    };


    // Login
    const handleSubmit = (e) => {

        e.preventDefault();

        setError("");


        // 1️⃣ Empty fields
        if (
            !formData.email.trim() ||
            !formData.password
        ) {

            setError(
                "Please enter your Owl Address and password."
            );

            return;
        }


        // 2️⃣ Get registered users
        const users =
            JSON.parse(
                localStorage.getItem("studyhubUsers")
            ) || [];


        // 3️⃣ Find user
        const user = users.find(
            (user) =>
                user.email.toLowerCase() ===
                formData.email.trim().toLowerCase()
        );


        // 4️⃣ Email doesn't exist
        if (!user) {

            setError(
                "No wizard was found with this Owl Address."
            );

            return;
        }


        // 5️⃣ Password check
        if (user.password !== formData.password) {

            setError(
                "Incorrect magical password. Please try again."
            );

            return;
        }


        // 6️⃣ Save current user
        localStorage.setItem(
            "studyhubCurrentUser",
            JSON.stringify(user)
        );


        // 7️⃣ Remember me
        if (rememberMe) {

            localStorage.setItem(
                "studyhubRememberMe",
                "true"
            );

        } else {

            localStorage.removeItem(
                "studyhubRememberMe"
            );

        }


        // 8️⃣ Redirect to user's house
        navigate(`/${user.house}`);

    };


    return (

        <div className="auth-page">

            <div className="auth-card">

                {/* LOGO */}

                <div className="auth-logo">
                    ⚡ StudyHub
                </div>


                {/* HEADING */}

                <p className="auth-label">
                    WELCOME BACK, WIZARD
                </p>

                <h1>
                    Enter the Wizarding World
                </h1>

                <p className="auth-subtitle">
                    Continue your study journey and return
                    to your Hogwarts house.
                </p>


                {/* FORM */}

                <form onSubmit={handleSubmit}>


                    {/* EMAIL */}

                    <div className="auth-field">

                        <label>
                            Owl Address
                        </label>

                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                        />

                    </div>


                    {/* PASSWORD */}

                    <div className="auth-field">

                        <label>
                            Password
                        </label>

                        <input
                            type="password"
                            name="password"
                            placeholder="Enter your password"
                            value={formData.password}
                            onChange={handleChange}
                        />

                    </div>


                    {/* ERROR */}

                    {error && (

                        <p className="auth-error">
                            {error}
                        </p>

                    )}


                    {/* REMEMBER + FORGOT */}

                    <div className="signin-options">

                        <label className="remember-me">

                            <input
                                type="checkbox"
                                checked={rememberMe}
                                onChange={(e) =>
                                    setRememberMe(e.target.checked)
                                }
                            />

                            <span>
                                Remember me
                            </span>

                        </label>


                        <a
                            href="#"
                            onClick={(e) => e.preventDefault()}
                        >
                            Forgot Password?
                        </a>

                    </div>


                    {/* BUTTON */}

                    <button
                        type="submit"
                        className="auth-btn"
                    >
                        🪄 Enter StudyHub
                    </button>


                </form>


                {/* SIGN UP */}

                <p className="auth-switch">

                    New to StudyHub?

                    <a
                        href="#"
                        onClick={(e) => {

                            e.preventDefault();

                            navigate("/signup");

                        }}
                    >
                        Create Account
                    </a>

                </p>

            </div>

        </div>
    );
}

export default SignIn;