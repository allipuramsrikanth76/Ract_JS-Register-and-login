import "../styles/login.css";

import { Link, useNavigate } from "react-router-dom";

import logo from "../assets/logo.jpg";

function Login() {

    const navigate = useNavigate();

    const handleLogin = (e) => {

        e.preventDefault();

        navigate("/dashboard");
    };

    return (

        <section>

            <div className="login-container">

                <div className="login-box">

                    <img
                        className="logo"
                        src={logo}
                        alt="logo"
                    />

                    <h2 className="login-title">
                        Login Page
                    </h2>

                    <form
                        className="login-form"
                        onSubmit={handleLogin}
                    >

                        <input
                            type="email"
                            placeholder="Enter Email"
                            className="login-input"
                        />

                        <input
                            type="password"
                            placeholder="Enter Password"
                            className="login-input"
                        />

                        <button
                            type="submit"
                            className="login-button"
                        >
                            Login
                        </button>

                        <div>

                            <p>
                                Create a new account?{" "}

                                <Link to="/register">
                                    Click here
                                </Link>

                            </p>

                        </div>

                    </form>

                </div>

            </div>

        </section>
    );
}

export default Login;