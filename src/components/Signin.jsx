import axios from 'axios';
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Loader from './Loader';
import "../css/Form.css";

const Signin = () => {
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");

    const [loading,setLoading] = useState(false);
    const [success,setSuccess] = useState("");
    const [error,setError] = useState("");

    const navigate = useNavigate();

    const handlesubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const data = new FormData();
            data.append("email", email);
            data.append("password", password);

            const response = await axios.post(
                "https://karanimisheck22.alwaysdata.net/api/signin",
                data
            );

            setLoading(false);
            setSuccess(response.data.message);

            setEmail("");
            setPassword("");

            setTimeout(() =>{
                setSuccess("");
            }, 5000);

            if (response.data.user) {
                navigate("/");
            } else {
                setError(response.data.message);
            }

        } catch (error) {
            setLoading(false);
            setError(error.message);
        }
    };

    return (
        <div className="row justify-content-center mt-5">
            <div className="cards col-md-5">

                <h1>Welcome Back</h1>

                {/* Loader */}
                {loading && (
                    <div className="loader-top">
                        <Loader />
                    </div>
                )}

                {/* Success */}
                {success && <div className="success-box">{success}</div>}

                {/* Error */}
                {error && <div className="error-box">{error}</div>}

                <form onSubmit={handlesubmit}>

                    <div className="form-group">
                        <input
                            type="email"
                            placeholder=" "
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <label>Email Address</label>
                    </div>

                    <div className="form-group">
                        <input
                            type="password"
                            placeholder=" "
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <label>Password</label>
                    </div>

                    <button type="submit" className="btn-submit">
                        Sign In
                    </button>

                </form>

                <div className="signup-link">
                    Don't have an account? <Link to="/signup">Sign up</Link>
                </div>

            </div>
        </div>
    );
}

export default Signin;
