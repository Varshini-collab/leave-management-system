import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [department, setDepartment] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleRegister = (e) => {
        e.preventDefault();

        if (name && email && department && password) {
            navigate("/");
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
                        Start managing
                        <br />
                        your leave today.
                    </h1>

                    <p>
                        Create your employee account and
                        manage leave requests, balances and
                        approvals in one place.
                    </p>

                    <div className="features">
                        <div>✓ Simple Leave Application</div>
                        <div>✓ View Available Leave</div>
                        <div>✓ Track Leave History</div>
                        <div>✓ Secure Employee Account</div>
                    </div>

                </div>

                <div className="form-section">

                    <div className="form-header">

                        <span className="welcome-icon">
                            ✨
                        </span>

                        <h2>Create Account</h2>

                        <p>
                            Register as an employee to continue
                        </p>

                    </div>

                    <form onSubmit={handleRegister}>

                        <div className="input-group">
                            <label>Full Name</label>

                            <input
                                type="text"
                                placeholder="Enter your full name"
                                value={name}
                                onChange={(e) =>
                                    setName(e.target.value)
                                }
                                required
                            />
                        </div>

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
                            <label>Department</label>

                            <select
                                value={department}
                                onChange={(e) =>
                                    setDepartment(e.target.value)
                                }
                                required
                            >
                                <option value="">
                                    Select department
                                </option>

                                <option value="HR">
                                    Human Resources
                                </option>

                                <option value="IT">
                                    Information Technology
                                </option>

                                <option value="Finance">
                                    Finance
                                </option>

                                <option value="Marketing">
                                    Marketing
                                </option>

                                <option value="Operations">
                                    Operations
                                </option>
                            </select>
                        </div>

                        <div className="input-group">
                            <label>Password</label>

                            <input
                                type="password"
                                placeholder="Create a password"
                                value={password}
                                onChange={(e) =>
                                    setPassword(e.target.value)
                                }
                                required
                            />
                        </div>

                        <button type="submit">
                            Create Account
                            <span>→</span>
                        </button>

                    </form>

                    <div className="divider">
                        <span>OR</span>
                    </div>

                    <p className="register-text">
                        Already have an account?
                        {" "}
                        <Link to="/">
                            Sign In
                        </Link>
                    </p>

                </div>

            </div>

        </div>
    );
}

export default Register;