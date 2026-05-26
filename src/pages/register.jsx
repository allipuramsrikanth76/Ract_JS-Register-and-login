import { Link } from "react-router-dom";

import "../styles/register.css";
import logo from "../assets/logo.jpg";


function Register() {
    return (
        <div className="register-container">
            <div className="register-box">
                <img className="logo" src={logo} alt="logo" />
                <h5 className="register-title">Register page</h5>

                <form className="register-form">
                    <input
                        type="text"
                        className="register-input"
                        placeholder="Enter your name"
                    />

                    <input
                        type="email"
                        className="register-input"
                        placeholder="Enter email"
                    />

                    <input
                        type="password"
                        className="register-input"
                        placeholder="******"
                    />
                    <button type="submit" className="register-button">
                        Submit
                    </button>
                    <p>I have already account? <Link to="/">Click here</Link></p>
                </form>

            </div>
        </div>
    )
}


export default Register;













