import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();

        if (email && password) {
            navigate("/dashboard");
        }
    };

    return (
        <div className="auth-page">

            <div className="login-card">

                <div className="brand-section">

                    <div className="brand-logo">
                        Leave<span>Flow</span>
                    </div>

                    <h1>
                        Manage your leave.
                        <br />
                        Simply & efficiently.
                    </h1>

                    <p>
                        A smart leave management system
                        designed to make employee leave
                        requests easier and faster.
                    </p>

                    <div className="features">
                        <div>✓ Easy Leave Application</div>
                        <div>✓ Real-time Leave Balance</div>
                        <div>✓ Track Leave Requests</div>
                        <div>✓ Fast Approval Process</div>
                    </div>

                </div>

                <div className="form-section">

                    <div className="form-header">

                        <span className="welcome-icon">👋</span>

                        <h2>Welcome Back</h2>

                        <p>
                            Sign in to continue to your dashboard
                        </p>

                    </div>

                    <form onSubmit={handleLogin}>

                        <div className="input-group">

                            <label>Email Address</label>

                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) =>
                                    setEmail(e.target.value)
                                }
                                required
                            />

                        </div>

                        <div className="input-group">

                            <label>Password</label>

                            <input
                                type="password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) =>
                                    setPassword(e.target.value)
                                }
                                required
                            />

                        </div>

                        <div className="form-options">

                            <label className="remember">
                                <input type="checkbox" />
                                Remember me
                            </label>

                            <a href="#forgot">
                                Forgot password?
                            </a>

                        </div>

                        <button type="submit">
                            Sign In
                            <span>→</span>
                        </button>

                    </form>

                    <div className="divider">
                        <span>OR</span>
                    </div>

                    <p className="register-text">
                        Don't have an account?
                        {" "}
                        <Link to="/register">
                            Create Account
                        </Link>
                    </p>

                </div>

            </div>

        </div>
    );
}

export default Login;